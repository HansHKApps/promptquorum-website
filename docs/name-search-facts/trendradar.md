# TrendRadar (read for /power-local-llm/trendradar-review)

## 1. Not said up front
- Default model is `deepseek/deepseek-flash` (cloud); AI analysis and translation are enabled, output language Chinese | https://github.com/sansan0/TrendRadar/blob/master/config/config.yaml | read 2026-12-25
- Web search has one built-in provider, DeepSeek | https://trendradar.sandev.cc/en/faq/ | read 2026-12-25
- `docker/.env` ships in the repository; README-EN calls it not tracked, the Docker docs call it tracked | https://trendradar.sandev.cc/en/docs/docker/ | read 2026-12-25

## 2. Known problems
- GitHub Actions workflow stops without a check-in every 7 days; history needs remote storage | https://trendradar.sandev.cc/en/faq/ | read 2026-12-25

## 3. Reasons for care
- Hot lists come from the third-party newsnow API; README asks for moderate request frequency | https://github.com/sansan0/TrendRadar/blob/master/README-EN.md | read 2026-12-25
- MCP HTTP token is empty by default (no authentication) | https://github.com/sansan0/TrendRadar/blob/master/README-EN.md | read 2026-12-25

## 4. Alternatives (and when each is better)
- Local Deep Research, Vane, GPT Researcher (one-off questions), Feeds Fun (reading feeds in a browser) | existing PromptQuorum reviews

## 5. What our page adds
- Ollama settings, outside services and running options in one place | https://trendradar.sandev.cc/en/docs/ai-analysis/ | read 2026-12-25

## Not found
- No privacy policy or impressum on trendradar.sandev.cc (404); no company or country named (read 2026-12-25).
- Not tested by PromptQuorum.
