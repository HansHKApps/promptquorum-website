# ZoneMinder (read for /power-local-llm/zoneminder-review)

## 1. Not said up front
- Object detection is not in the core install; Docker route needs the -es image (event server) plus a pyzm-serve container | https://zoneminder.readthedocs.io/en/latest/installationguide/docker.html | read 2026-12-25
- Hook setup needs command line, Python and troubleshooting; licence plate recognition uses cloud services | https://zmeventnotificationng.readthedocs.io/en/latest/guides/hooks.html | read 2026-12-25
## 2. Known problems
- 1.38.5 (in 1.38.6) fixes 19 reported vulnerabilities | https://github.com/ZoneMinder/zoneminder/releases/tag/1.38.5 and /1.38.6 | read 2026-12-25
- Old zmeventnotification repository is archived | https://github.com/ZoneMinder/zmeventnotification | read 2026-12-25
## 3. Reasons for care
- 1.38 starts with authentication off; default admin/admin; go2rtc streams not protected by the ZM login | Docker guide above | read 2026-12-25
## 4. Alternatives (and when each is better)
- Frigate or Viseron: object detection built in / as components. Blue Iris: Windows. Scrypted: HomeKit and Google Home.
## 5. What our page adds
- Core vs add-on split, login default, update advice, comparison.
- zoneminder.com showed a bot challenge and was not read.
