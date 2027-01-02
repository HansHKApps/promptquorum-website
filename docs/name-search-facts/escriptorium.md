# eScriptorium (read for /power-local-llm/escriptorium-review)

## 1. Not said up front
- Docker install ships SECRET_KEY "changeme" and superuser admin/admin in the example variables; change both | Docker install wiki | read 2027-01-02
- Linux, macOS, or Windows with WSL | README | read 2027-01-02
## 2. Known problems
- none recorded from primary sources
## 3. Reasons for care
- Runs as a multi-service stack (web server, Django, Celery, PostgreSQL, Redis, Kraken); Elasticsearch disabled by default | Docker install wiki | read 2027-01-02
- Flower monitoring UI on port 5555 is unauthenticated | Docker install wiki | read 2027-01-02
## 4. Alternatives (and when each is better)
- Kraken (command line), PaddleOCR (modern documents), OCRmyPDF (searchable PDFs) | our tiles | read 2027-01-02
## 5. What our page adds
- Install requirements, default-password warning and role compared with Kraken; no testing claimed.
