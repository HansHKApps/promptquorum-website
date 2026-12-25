# Roboflow Inference (read for /power-local-llm/roboflow-inference-review)

## 1. Not said up front
- No authentication by default; Jetson images are published on 0.0.0.0 | https://github.com/roboflow/inference/blob/main/inference_cli/server.py | read 2026-12-25
- Workflows Custom Python execution is enabled by default | https://github.com/roboflow/inference/blob/main/inference/core/env.py | read 2026-12-25
- Pingbacks can carry request details and model results (images removed) | https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py | read 2026-12-25
- Periodic pingbacks to Roboflow are on by default; the CLI sets METRICS_ENABLED itself, so use --metrics-disabled | https://github.com/roboflow/inference/blob/main/inference_cli/lib/container_adapter.py | read 2026-12-25
## 2. Known problems
- The README quick start uses --dev, which turns on the builder UI and a Jupyter server | https://github.com/roboflow/inference/blob/main/inference_cli/server.py | read 2026-12-25
- A macOS 15 build does not establish compatibility with older macOS versions | https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md | read 2026-12-25
## 3. Reasons for care
- Core Apache-2.0; model folders and inference/enterprise use other licences | https://github.com/roboflow/inference/blob/main/LICENSE | read 2026-12-25
- Terms of service say they also cover the self-run Inference server | https://roboflow.com/terms | read 2026-12-25
## 4. Alternatives (and when each is better)
- OpenVINO (Intel hardware), Triton Inference Server (many model types), Frigate (camera recording) | existing PromptQuorum reviews
## 5. What our page adds
- One place for the default access, code execution, reporting and licence settings
