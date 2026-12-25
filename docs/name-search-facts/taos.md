# taOS (read for /power-local-llm/taos-review)

## 1. Not said up front
- The server installer sets TAOS_HOST=0.0.0.0, so the service listens on all network interfaces (port 6969). | https://github.com/jaylfc/taOS/blob/master/scripts/install-server.sh | read 2026-12-25
- An anonymous version-check ping to taos.my is on by default; TAOS_NO_UPDATE_PING=1 or the Settings switch stops it. | https://github.com/jaylfc/taOS/blob/master/tinyagentos/auto_update.py | read 2026-12-25

## 2. Known problems
- The README says some catalog apps, frameworks and models will fail to install. | https://github.com/jaylfc/taOS | read 2026-12-25

## 3. Reasons for care
- Beta software; the current release is a security fix. | https://github.com/jaylfc/taOS/releases/tag/v1.0.0-beta.63 | read 2026-12-25
- The Linux worker setup creates a privileged LXC container running processes as root. | https://github.com/jaylfc/taOS | read 2026-12-25

## 4. Alternatives (and when each is better)
- CoWork OS: when a desktop agent with approval profiles is enough. | /power-local-llm/cowork-os-review | read 2026-12-25
- Octop: when a household or small team wants self-hosted agents. | /power-local-llm/octop-review | read 2026-12-25
- Agent Zero: when one autonomous agent in a web page or terminal is enough. | /power-local-llm/agent-zero-review | read 2026-12-25

## 5. What our page adds
- States the network binding and the default ping from the installer and source, with the switch that disables the ping. | https://taos.my/privacy.html | read 2026-12-25
