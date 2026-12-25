# SDMetrics (read for /power-local-llm/sdmetrics-review)

## 1. Not said up front
- Python library only (pip/conda); no installer or GUI. | https://docs.sdv.dev/sdmetrics/getting-started/installation | read 2026-12-25
- Installation page says developed and tested on Python 3.8-3.13; 0.33.1 requires >=3.10,<3.15. | same page; https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/pyproject.toml | read 2026-12-25
- DCR privacy metrics also sample the real reference data when num_rows_subsample is set (source code). | https://github.com/sdv-dev/SDMetrics/tree/v0.33.1/sdmetrics/single_table/privacy | read 2026-12-25
- Saved reports are pickle files. | https://github.com/sdv-dev/SDMetrics/blob/v0.33.1/sdmetrics/reports/base_report.py | read 2026-12-25
## 2. Known problems
- Open user report: subsampling moves DCR scores towards "protected"; no maintainer reply seen; not reproduced by us. | https://github.com/sdv-dev/SDMetrics/issues/934 | read 2026-12-25
- Open user report: Column Pair Trends bins real and synthetic numeric columns separately. | https://github.com/sdv-dev/SDMetrics/issues/973 | read 2026-12-25
## 3. Reasons for care
- Package classifier "Development Status :: 2 - Pre-Alpha". | pyproject.toml above | read 2026-12-25
- Privacy metrics rest on statistical patterns; the reader decides. | https://docs.sdv.dev/sdmetrics/data-metrics/privacy | read 2026-12-25
## 4. Alternatives (and when each is better)
- Kiln: generating data and running evals in one app. | /power-local-llm/kiln-review
- FiftyOne: vision datasets. | /power-local-llm/fiftyone-review
## 5. What our page adds
- Privacy-score caveat plus the Python version mismatch in one place.
