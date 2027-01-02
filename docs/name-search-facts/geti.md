# Geti (read for /power-local-llm/geti-review)

## 1. Not said up front
- Geti covers annotation, fine-tuning, optimization and inference in one application that runs as a native Windows app or a Docker image on your own hardware. | https://github.com/open-edge-platform/geti | read 2027-01-02
## 2. Known problems
- None collected from issue reports in this pass; not searched exhaustively.
## 3. Reasons for care
- No login: the [installation guide](https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md) says there is no built-in authentication and the server listens on all network interfaces by default; restrict it with a firewall or proxy. | read 2027-01-02
- Licences: the Windows package uses the Intel Simplified Software License, not Apache 2.0. | read 2027-01-02
- Models: Ultralytics YOLO models carry the AGPL-3.0 licence. | read 2027-01-02
- Offline sites: pretrained weights are downloaded automatically, so an air-gapped setup needs them placed by hand. | read 2027-01-02
- Older NVIDIA cards below compute capability 7.5 need a manual patch. | read 2027-01-02
## 4. Alternatives (and when each is better)
- Label Studio: Labeling platform for many data types
- X-AnyLabeling: Desktop tool for AI-assisted labeling
- Labelme: Simple image annotation tool
## 5. What our page adds
- Data flow, requirements and limits from the sources, in nine languages.

Sources: https://github.com/open-edge-platform/geti https://github.com/open-edge-platform/geti/releases/tag/app%2Fv3.4.0 https://github.com/open-edge-platform/geti/blob/develop/application/docs/install.md https://docs.geti.intel.com https://software.intel.com/sites/landingpage/pintool/intel-simplified-software-license.txt
