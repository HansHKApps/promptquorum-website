# BankMCP (read for /power-local-llm/bankmcp-review)

## 1. Not said up front
- Local models are labelled experimental; the maker reports an 8B model on a 24 GB MacBook Air gave correct per-account balances, a wrong total, ten minutes per answer | https://github.com/noskillish/bankmcp#local-models-experimental | read 2026-12-25
- Every balance and transaction request passes through Enable Banking | https://github.com/noskillish/bankmcp#how-it-works | read 2026-12-25
- Enable Banking restricted mode is for your own accounts, individual non-commercial use | README "Going live" | read 2026-12-25
- Requires Node 24 or newer; local setup shows a browser certificate warning | README "Setup" | read 2026-12-25
## 2. Known problems
- Open user report: Enable Banking refused to create the application during setup; the reporter suspected two-factor login on their own account; no reply | https://github.com/noskillish/bankmcp/issues/29 | read 2026-12-25
## 3. Reasons for care
- Anyone with the admin password of a hosted server can read the accounts; transaction text written by others can mislead an assistant | README "Security notes" | read 2026-12-25
- The assistant keeps the conversation; a cloud assistant therefore receives the figures it asks for | https://bankmcp.dk/security/ | read 2026-12-25
- Version 0.1.16; repository created September 2026 | GitHub | read 2026-12-25
- No maker privacy policy or impressum found; no country stated | https://bankmcp.dk | read 2026-12-25
## 4. Alternatives (and when each is better)
- TaxHacker: receipts and invoices, no bank connection | /power-local-llm/taxhacker-review
- LocalMCP: Mail, Calendar and Notes on a Mac, not banking | /power-local-llm/localmcp-review
- Browser MCP: general browser control | /power-local-llm/browser-mcp-review
## 5. What our page adds
- The local-model limit, the Enable Banking hop and the usage restriction on the first screen. We did not install or test BankMCP.
