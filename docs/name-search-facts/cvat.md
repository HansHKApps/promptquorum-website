# CVAT (read for /power-local-llm/cvat-review)

## 1. Not said up front
- Built-in auto-labeling with SAM 2 and SAM 3, the quality control UI, advanced project analytics, AI agents and SSO are listed as features of CVAT Online paid plans and Enterprise | https://github.com/cvat-ai/cvat#readme | read 2026-12-25
- Community adds models as Nuclio functions only; third-party (Hugging Face, Roboflow) and native agent functions are not available in it | https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/ | read 2026-12-25
- The installation guide clones the default branch (develop), whose compose file defaults to `dev` images; the compose file at tag v2.87.0 defaults to v2.87.0 | https://docs.cvat.ai/docs/administration/community/basics/installation/ , https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml | read 2026-12-25

## 2. Known problems
- Security advisories between October and December 2026, some high (stored XSS fixed in 2.85.0, path traversal fixed in 2.79.0); the two newest (medium) fixed in 2.87.0 | https://github.com/cvat-ai/cvat/security/advisories | read 2026-12-25

## 3. Reasons for care
- The Nuclio dashboard has no authentication | https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/ | read 2026-12-25
- Serverless functions may use third-party assets under separate licences, including non-commercial | https://github.com/cvat-ai/cvat#readme | read 2026-12-25
- Safari is not supported; primarily tested with Chrome and Edge | https://github.com/cvat-ai/cvat#readme | read 2026-12-25
- "No data leaves your environment" is the maker's statement; not measured by us | same README | read 2026-12-25

## 4. Alternatives (and when each is better)
- Label Studio: when text and other data types are labeled too; its free edition has no roles | /power-local-llm/label-studio-review | read 2026-12-25
- Labelme: one person annotating images on a desktop | /power-local-llm/labelme-review | read 2026-12-25
- FiftyOne: examining and curating datasets (adjacent task) | /power-local-llm/fiftyone-review | read 2026-12-25

## 5. What our page adds
- The free edition's model limits and the dev-image trap in one place. Not tested by PromptQuorum.
