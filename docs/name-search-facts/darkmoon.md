# Darkmoon (read for /power-local-llm/darkmoon-review)

## 1. Not said up front
- Darkmoon can run its agents on Ollama or llama.cpp and replaces recognised hosts and credentials with local tokens before a cloud model sees them. | https://github.com/ASCIT31/Dark-Moon | read 2027-01-02
## 2. Known problems
- None collected from issue reports in this pass; not searched exhaustively.
## 3. Reasons for care
- Permission: unauthorised testing is illegal in many countries; get written authorisation and a defined scope first. | read 2027-01-02
- Host access: the default [compose file](https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml) mounts the Docker socket and uses host networking; the maker advises a dedicated machine or virtual machine. | read 2027-01-02
- Cloud models: the Privacy Gateway masks values it recognises, so the maker says it reduces exposure without guaranteeing it. | read 2027-01-02
- Small models: the documentation says 7B and 13B models do not finish a campaign. | read 2027-01-02
- Findings: exploitation is asserted by the agent, so a human must review each result. | read 2027-01-02
## 4. Alternatives (and when each is better)
- Strix: Agents that test applications
- PentAGI: Self-hosted pentest agents with web interface
- HolmesGPT: Incident investigation, not penetration testing
## 5. What our page adds
- Data flow, requirements and limits from the sources, in nine languages.

Sources: https://github.com/ASCIT31/Dark-Moon https://github.com/ASCIT31/Dark-Moon/releases/tag/v1.7.0 https://github.com/ASCIT31/Dark-Moon/blob/master/docs/full.md https://github.com/ASCIT31/Dark-Moon/blob/master/docker-compose.yml https://dark-moon.org
