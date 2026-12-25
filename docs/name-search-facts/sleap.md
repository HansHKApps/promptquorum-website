# SLEAP (read for /power-local-llm/sleap-review)

## 1. Not said up front
- The GUI "share usage data" preference defaults to True; it posts SLEAP version, Python version, conda env folder name and OS platform to analytics.sleap.ai on start. | https://github.com/talmolab/sleap/blob/develop/sleap/prefs.py and /sleap/gui/web.py | read 2026-12-25
- Opt out via Help > Improve SLEAP > Share usage data, or --no-usage-data; API and CLIs do not share. | https://docs.sleap.ai/latest/help/#usage | read 2026-12-25
- Python 3.11 to 3.13; no installer, uv or pip. | https://docs.sleap.ai/latest/installation/ | read 2026-12-25
## 2. Known problems
- User report (open, 2026-12-23): PyAV backend can return later frames when seeking in long H.264 AVI files. | https://github.com/talmolab/sleap/issues/2920 | read 2026-12-25
## 3. Reasons for care
- Clear BSD licence: no express or implied patent licence; copyright Talmo Pereira and Trustees of Princeton University. | https://github.com/talmolab/sleap/blob/develop/LICENSE | read 2026-12-25
## 4. Alternatives (and when each is better)
- DeepLabCut (LGPL-3.0): another open-source pose-estimation toolbox. | https://github.com/DeepLabCut/DeepLabCut | read 2026-12-25
- Labelme: when only still-image annotation is needed. | /power-local-llm/labelme-review
## 5. What our page adds
- Usage-data default, fields sent and opt-out in one place; install limits; licence note. Not tested.
