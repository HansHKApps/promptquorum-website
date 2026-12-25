# PaddleOCR (read for /power-local-llm/paddleocr-review)

## 1. Not said up front
- paddleocr.com redirects to aistudio.baidu.com/paddleocr (hosted service) | https://www.paddleocr.com | read 2026-12-25
- Document parsing needs extra dependency group and an inference engine | https://www.paddleocr.ai/latest/en/version3.x/installation.html | read 2026-12-25
## 2. Known problems
- vLLM serving not on x64 CPU / Apple Silicon; vLLM, SGLang, FastDeploy not native on Windows | https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html | read 2026-12-25
## 3. Reasons for care
- MCP server modes include official online API and Baidu Qianfan, not only local | https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html | read 2026-12-25
- First run downloads model files | docs PaddleOCR-VL usage | read 2026-12-25
## 4. Alternatives (and when each is better)
- Docling, MinerU, Marker (document converters; no accuracy comparison made) | our reviews | 2026-12-25
## 5. What our page adds
- Separates the hosted site from the local toolkit and states setup and hardware limits.
