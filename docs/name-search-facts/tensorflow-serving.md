# TensorFlow Serving (read for /power-local-llm/tensorflow-serving-review)

## 1. Not said up front
- gRPC uses insecure server credentials unless an SSL config file or ALTS is set; no API key flag found | https://github.com/tensorflow/serving/blob/master/tensorflow_serving/model_servers/main.cc | read 2026-12-25
- APT package source is amd64 only | https://github.com/tensorflow/serving/blob/master/tensorflow_serving/g3doc/setup.md | read 2026-12-25

## 2. Known problems
- User report: Docker container does not work on Apple M1 Macs | https://github.com/tensorflow/serving/issues/1948 | read 2026-12-25

## 3. Reasons for care
- 2.22.0 limits REST/JSON nesting depth to 256 (breaking change) | https://github.com/tensorflow/serving/releases/tag/2.22.0 | read 2026-12-25

## 4. Alternatives (and when each is better)
- KServe (Kubernetes platform), OpenLLM (open LLMs behind an OpenAI-compatible API) | /power-local-llm/*-review | read 2026-12-25

## 5. What our page adds
- Network security default, platform limits and the difference from chat apps in one place.
