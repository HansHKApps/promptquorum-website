# Tiledesk (read for /power-local-llm/tiledesk-review)

## 1. Not said up front
- The Community Docker Compose setup is labelled beta | https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/README.md | read 2026-12-25
- The same guide documents a default admin login (admin@tiledesk.com / superadmin) | same | read 2026-12-25
- The default docker-compose.yml pins tiledesk-server 2.13.23-op1 and dashboard 2.7.134-stage; npm lists server 3.9.0 | https://github.com/Tiledesk/tiledesk/blob/master/docker-compose/docker-compose.yml , https://www.npmjs.com/package/@tiledesk/tiledesk-server | read 2026-12-25
- The Compose file contains no model server; Ollama is added later as an external server URL | compose file and README | read 2026-12-25
- Custom embeddings are optional and replace OpenAI's default embeddings | Compose README | read 2026-12-25
## 2. Known problems
- The npm package names github.com/Tiledesk/tiledesk-server, which returned 404 (the npm tarball itself is downloadable) | https://github.com/Tiledesk/tiledesk-server | read 2026-12-25
- Design Studio cannot run standalone | https://github.com/Tiledesk/design-studio | read 2026-12-25
## 3. Reasons for care
- Server package: package.json says AGPL-3.0, the bundled LICENSE file is MIT; deployment repo, dashboard and Design Studio MIT | npm tarball 3.9.0, GitHub | read 2026-12-25
- Enterprise images need credentials | https://github.com/Tiledesk/tiledesk | read 2026-12-25
- Dashboard source tags Ollama and vLLM integrations as Pro plan; effect on self-hosting not verified | https://github.com/Tiledesk/tiledesk-dashboard/blob/master/src/app/integrations/utils.ts | read 2026-12-25
- Cloud service lists OpenAI Ireland for AI functions; self-hosted data may not reach Tiledesk (privacy policy sections 13 and 20) | https://tiledesk.com/privacy-html/ | read 2026-12-25
## 4. Alternatives (and when each is better)
- Chatwoot: support desk first; AI agent is paid | /power-local-llm/chatwoot-review
- ChatterMate: AI-first support widget with local models | /power-local-llm/chattermate-review
- Typebot: flow forms and chatbots without a human inbox focus | /power-local-llm/typebot-review
- Flowise: build LLM flows rather than run a support desk | /power-local-llm/flowise-ai-visual-workflow-builder-review
## 5. What our page adds
- Setup caveats (beta, default login, pinned versions, default cloud endpoints) and licences per component in one place. We did not install or test Tiledesk.
