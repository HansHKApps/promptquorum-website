# Label Studio (read for /power-local-llm/label-studio-review)

## 1. Not said up front
- Since release 1.23.1, `ML_BLOCK_LOCAL_IP` defaults to true: ML backends on `localhost` or a private network are blocked. Release notes say to set `ML_BLOCK_LOCAL_IP=false` or change the blocked ranges | https://github.com/HumanSignal/label-studio/releases/tag/1.23.1 | read 2026-12-25
- The 1.23.2 source applies that setting to the ML backend URL check | https://github.com/HumanSignal/label-studio/blob/1.23.2/label_studio/ml/serializers.py | read 2026-12-25
- The ML integration guide shows `http://localhost:9090` as the backend URL; we found no mention of the setting on that page | https://labelstud.io/guide/ml | read 2026-12-25
- Usage statistics (page visits, number of annotations, data types in labeling configurations) are collected; `COLLECT_ANALYTICS=False` disables them | https://labelstud.io/guide/security | read 2026-12-25
- The open-source settings in 1.23.2 set a default Sentry address for backend and browser error reports, with `send_default_pii=True`; an empty `SENTRY_DSN` / `FRONTEND_SENTRY_DSN` leaves it unset (get_env returns the empty string) | https://github.com/HumanSignal/label-studio/blob/1.23.2/label_studio/core/settings/label_studio.py , .../core/utils/sentry.py , .../core/utils/params.py | read 2026-12-25
- A latest-version check against PyPI is on by default (`LATEST_VERSION_CHECK`) | https://github.com/HumanSignal/label-studio/blob/1.23.2/label_studio/core/settings/base.py | read 2026-12-25
- Community Edition has no role-based access control or role-based review workflows; all users have the same access | https://labelstud.io/guide/label_studio_compare and https://labelstud.io/guide/signup | read 2026-12-25

## 2. Known problems
- Security advisories published in late September, one rated critical (stored XSS), fixed in 1.23.1 and 1.23.2 | https://github.com/HumanSignal/label-studio/security/advisories | read 2026-12-25
- 1.23.2 upgrade note: older pip installs saved the generated SECRET_KEY in a file other local users could read; rotate it | https://github.com/HumanSignal/label-studio/releases/tag/1.23.2 | read 2026-12-25
- The installation guide names Python 3.6 / 3.8 while the README and PyPI require 3.10 or later | https://labelstud.io/guide/install.html , https://pypi.org/project/label-studio/ | read 2026-12-25

## 3. Reasons for care
- See 1 (telemetry, error reports). The privacy policy is dated 27 August 2019 and covers the website, products and services | https://humansignal.com/legal/privacy-policy | read 2026-12-25
- The SAM 2 example backend README says SAM 2 only runs on GPU (note dated 8/1/2024) | https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/segment_anything_2_image | read 2026-12-25

## 4. Alternatives (and when each is better)
- Labelme: single-user desktop image annotation with offline AI drafting | /power-local-llm/labelme-review | read 2026-12-25
- Kiln: evals, synthetic data and fine-tuning for LLMs (adjacent task) | /power-local-llm/kiln-review | read 2026-12-25
- LLaMA-Factory: fine-tuning after the data is labeled (adjacent task) | /power-local-llm/llama-factory-review | read 2026-12-25

## 5. What our page adds
- The localhost block and the setting to change, the two default data flows and how to switch them off, and the Community limits in one place. Not tested by PromptQuorum.
