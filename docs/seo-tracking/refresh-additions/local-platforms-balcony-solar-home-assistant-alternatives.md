
## 2026-12-18 (vs 6e78ac3d5cc0306d18cd9b8353f764302cf25979)
- Home Assistant lists 1,600+ integrations on home-assistant.io (checked 18 Dec 2026) and has a large community, which makes it a common default for general automation. EVCC is the purpose-built choice if EV surplus charging is your goal. ioBroker is the strong alternative for DACH (German-speaking) u
- Home Assistant: 1,600+ integrations listed on its own site, large community, active control + automation — a common default
- Home Assistant lists 1,600+ integrations on home-assistant.io (checked 18 Dec 2026) and has a large community — a common default for anyone who wants general automation plus solar monitoring.
- **Home Assistant** — Open source (Apache 2.0), local-first, Python-based. Latest release 2026.12.2 (10 Dec 2026). Runs on Home Assistant Green, a Raspberry Pi 4 or 5, an x86-64 machine or a VM; Home Assistant Yellow is no longer manufactured. Core integrations such as SMA and Fronius poll the invert
- **openHAB** — Open source (EPL 2.0), local-first, Java-based. Latest stable release 5.2.5 (18 Nov 2026). The official Modbus binding reads and writes over Modbus TCP and serial (RTU), and an HTTP binding covers REST devices. Things can be set up in the web UI or in text files; many users find the le
- **ioBroker** — Open source (MIT), local-first, Node.js-based. js-controller 8.0.2 (16 Dec 2026). It has a large German-language community. Adapters: Modbus 9.7.0 (6 Dec 2026), MQTT 9.5.2 (15 Dec 2026), SMA Energy Meter 1.4.0 (11 Sep 2026), Fronius 2.2.0 (7 Mar 2026) and OpenDTU 4.1.1 (5 Nov 2026), w
- **Node-RED** — Open source (Apache 2.0), local-first, Node.js-based visual flow editor. Latest release 5.0.12 (18 Dec 2026). MQTT and HTTP nodes are built in; Modbus TCP/RTU comes from the community package node-red-contrib-modbus (5.62.1, 25 Oct 2026). Usually a companion to Home Assistant or ioBro
- **EVCC** — Open source (MIT), local-first, documentation in German and English. Latest release 0.321.1 (18 Dec 2026). Built for PV-surplus charging of EVs, heat pumps and home batteries; it works with hundreds of devices, including Fronius, SMA, Sungrow and Victron (check [docs.evcc.io](https://docs
- **Solar Assistant** — Commercial (proprietary licence): €59 one-time with lifetime updates and a 30-day free trial for inverters under 30 kW; installations of 30 kW or more cost €120 extra ([solar-assistant.io](https://solar-assistant.io/shop/products/software)). Runs from an SD-card image on a Rasp
- **Victron Venus OS / Cerbo GX** — Partly open source: Victron publishes some parts on GitHub and keeps others closed. Latest Raspberry Pi 4 release v3.86 (2 Dec 2026). Sold on GX devices such as the Cerbo GX and Ekrano GX and offered as a free download for Raspberry Pi, where it is a community effor
- **Grafana + Telegraf + InfluxDB** — Open-source monitoring and analytics stack: Grafana 13.4.0 (8 Dec 2026, AGPL-3.0), Telegraf 1.41.0 (14 Dec 2026, MIT) and InfluxDB 3.12.3 (23 Nov 2026). Telegraf collects data via MQTT subscriber, HTTP scrape or other input plugins; InfluxDB stores time series; Gr
- **ESPHome (standalone)** — Open source (MIT for the Python code, GPLv3 for the C++ runtime), firmware for ESP32 and ESP8266 microcontrollers. Latest release 2026.12.1 (16 Dec 2026). ESPHome is not a monitoring platform but a bridge: flash an inexpensive ESP32 board with firmware that talks Modbus RT
- €59 one-time; optional Pro add-on
- All "Runs locally" entries are Yes — that is the shared premise of every platform in this list. Reading your device does not depend on a vendor cloud. Internet access is still needed for installation and updates, Solar Assistant needs it once to activate its licence, and optional remote access or cl
- **The platforms in this guide are software with no direct exposure to trade tariffs.** The hardware they connect to is a different matter. The EU has restricted EU funding for projects using inverters from suppliers classed as high-risk since 1 May 2026; this applies to publicly funded projects, not
- No. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS, and Solar Assistant all connect to the same local protocols (Modbus, MQTT) that most balcony solar hardware exposes. Home Assistant has a large community and lists 1,600+ integrations, making it a common default, but it is not the only viable 
- The adapter registry lists Fronius 2.2.0 (7 Mar 2026), SMA Energy Meter 1.4.0 (11 Sep 2026), Modbus 9.7.0 (6 Dec 2026) and OpenDTU 4.1.1 (5 Nov 2026) for Hoymiles inverters. We did not verify Growatt adapters individually. Check the last release date and open issues in each adapter repository before
- For EV surplus charging, openWB is an open-source option with load management (GPL-3.0; its README says commercial use needs the written consent of openWB; openWB also sells its own wallboxes). Among general platforms, Home Assistant, openHAB and ioBroker can all build surplus-charging logic with au
- All three are free, open source and run locally: Home Assistant (Apache 2.0, Python), ioBroker (MIT, Node.js) and openHAB (EPL 2.0, Java). Home Assistant lists 1,600+ integrations, ioBroker a large German-language community and adapter model, and openHAB a strict rule framework that many users find 
- Is there a free alternative to Solar Assistant?
- Yes. Home Assistant, openHAB, ioBroker and Node-RED are free, but you set up the inverter connection yourself. Sunalyzer is a free, MIT-licensed monitoring tool that runs in Docker and, according to its README, works fully offline. It supports only Fronius Symo/Gen24 and single-phase Sunsynk/Deye hy
- Solar Assistant vs. Victron Venus OS — which one fits?
- Venus OS fits systems built around Victron equipment: it runs on GX devices such as the Cerbo GX, has a community Raspberry Pi image and controls Victron hardware natively. Solar Assistant is a paid product (€59 one-time) for a Raspberry Pi, Orange Pi or Docker host that supports many inverter brand
- [Home Assistant installation](https://www.home-assistant.io/installation/) — Recommended hardware; Home Assistant Green, Raspberry Pi 4 or 5, x86-64
- [Home Assistant: end of life for Home Assistant Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — Yellow no longer manufactured; software support continues
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — Release 2026.12.2 (10 Dec 2026), Apache 2.0 licence
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — Stable release 5.2.5 (18 Nov 2026), EPL 2.0 licence
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP and serial, read and write
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — Release 8.0.2 (16 Dec 2026), MIT licence
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — Release dates of the Modbus, MQTT, Fronius, SMA and OpenDTU adapters
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — Release v26.11.11 (11 Nov 2026), GPL-2.0 licence
- [Node-RED releases](https://github.com/node-red/node-red/releases) — Release 5.0.12 (18 Dec 2026), Apache 2.0 licence
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — Release 0.321.1 (18 Dec 2026), MIT licence
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — Sponsor token for many commercial chargers; €50 per year or €150 lifetime
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — €59 one-time, lifetime updates, 30-day trial
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — Settings written from Home Assistant or MQTT; model-dependent
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — Stable release 1 Dec 2026, beta 11 Dec 2026
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — Release v3.86 (2 Dec 2026)
- [Grafana releases](https://github.com/grafana/grafana/releases) — Release 13.4.0 (8 Dec 2026), AGPL-3.0 licence
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — Release 1.41.0 (14 Dec 2026), MIT licence
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — Release 3.12.3 (23 Nov 2026)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — MIT for Python code, GPLv3 for the C++ runtime; release 2026.12.1 (16 Dec 2026)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — Funding restriction from 1 May 2026; not an import ban
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — Optional add-on, €14 for one year; core updates stay free
- [Solar Assistant without internet](https://solar-assistant.io/help/getting-started/start-device-none) — Internet needed once to activate
- [Venus OS on Raspberry Pi](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — Community effort; installation guide
- [openWB software](https://github.com/openWB/core) — Version 2.4.0 (2 Dec 2026), GPL-3.0; README on commercial use
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — Release 0.33.0 (2 Jun 2026), MIT licence; supported inverters
- [EU targets solar inverters — pv magazine](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — DiversifyEU proposal, 9 Dec 2026
- [Home Assistant website](https://www.home-assistant.io/) — Integration count, 18 Dec 2026
- Home Assistant listet auf home-assistant.io mehr als 1.600 Integrationen (geprüft am 18. Dezember 2026) und hat eine große Community; das macht es zu einem verbreiteten Standard für allgemeine Automatisierung. EVCC ist die zweckgebaute Option, wenn Überschuss-Laden des E-Autos das Ziel ist. ioBroker
- Home Assistant: über 1.600 Integrationen auf der eigenen Website gelistet, große Community, aktive Steuerung und Automatisierung — ein verbreiteter Standard
- Home Assistant listet auf home-assistant.io mehr als 1.600 Integrationen (geprüft am 18. Dezember 2026) und hat eine große Community — ein verbreiteter Standard für alle, die allgemeine Automatisierung plus Solar-Monitoring wollen.
- **Home Assistant** — Open Source (Apache 2.0), lokal ausgelegt, Python-basiert. Aktuelle Version 2026.12.2 (10.12.2026). Läuft auf Home Assistant Green, einem Raspberry Pi 4 oder 5, einem x86-64-Rechner oder in einer VM; Home Assistant Yellow wird nicht mehr gefertigt. Kern-Integrationen wie SMA und
- **openHAB** — Open Source (EPL 2.0), lokal ausgelegt, Java-basiert. Aktuelle stabile Version 5.2.5 (18.11.2026). Das offizielle Modbus-Binding liest und schreibt über Modbus TCP und seriell (RTU), ein HTTP-Binding deckt REST-Geräte ab. Things lassen sich in der Web-Oberfläche oder in Textdateien ein
- **ioBroker** — Open Source (MIT), lokal ausgelegt, Node.js-basiert. js-controller 8.0.2 (16.12.2026). Es hat eine große deutschsprachige Community. Adapter: Modbus 9.7.0 (6.12.2026), MQTT 9.5.2 (15.12.2026), SMA Energy Meter 1.4.0 (11.9.2026), Fronius 2.2.0 (7.3.2026) und OpenDTU 4.1.1 (5.11.2026), 
- **Node-RED** — Open Source (Apache 2.0), lokal ausgelegt, Node.js-basierter visueller Flow-Editor. Aktuelle Version 5.0.12 (18.12.2026). MQTT- und HTTP-Nodes sind eingebaut; Modbus TCP/RTU kommt über das Community-Paket node-red-contrib-modbus (5.62.1, 25.10.2026). Meist Begleiter von Home Assistant
- **EVCC** — Open Source (MIT), lokal ausgelegt, Dokumentation auf Deutsch und Englisch. Aktuelle Version 0.321.1 (18.12.2026). Gebaut für PV-Überschuss-Laden von E-Autos, Wärmepumpen und Heimspeichern; funktioniert mit Hunderten Geräten, darunter Fronius, SMA, Sungrow und Victron (Ihr Modell unter [d
- **Solar Assistant** — Kommerziell (proprietäre Lizenz): einmalig 59 € mit lebenslangen Updates und 30 Tagen kostenloser Testphase für Wechselrichter unter 30 kW; ab 30 kW kommen 120 € hinzu ([solar-assistant.io](https://solar-assistant.io/shop/products/software)). Läuft von einem SD-Karten-Image auf
- **Victron Venus OS / Cerbo GX** — Teilweise Open Source: Victron veröffentlicht einige Teile auf GitHub und hält andere geschlossen. Aktuelle Raspberry-Pi-4-Version v3.86 (2.12.2026). Wird auf GX-Geräten wie Cerbo GX und Ekrano GX verkauft und als kostenloser Download für den Raspberry Pi angeboten,
- **Grafana + Telegraf + InfluxDB** — Open-Source-Stack für Monitoring und Analyse: Grafana 13.4.0 (8.12.2026, AGPL-3.0), Telegraf 1.41.0 (14.12.2026, MIT) und InfluxDB 3.12.3 (23.11.2026). Telegraf sammelt Daten per MQTT-Abonnement, HTTP-Abruf oder andere Input-Plugins; InfluxDB speichert Zeitreihen;
- **ESPHome (eigenständig)** — Open Source (MIT für den Python-Code, GPLv3 für die C++-Laufzeit), Firmware für ESP32- und ESP8266-Mikrocontroller. Aktuelle Version 2026.12.1 (16.12.2026). ESPHome ist keine Monitoring-Plattform, sondern eine Bridge: Sie flashen ein günstiges ESP32-Board mit Firmware, d
- 59 € einmalig; Pro-Erweiterung optional
- Alle „Lokal"-Einträge sind Ja — das ist die gemeinsame Grundlage aller Plattformen in dieser Liste. Das Auslesen Ihres Geräts hängt von keiner Hersteller-Cloud ab. Für Installation und Updates ist trotzdem Internet nötig, Solar Assistant braucht es einmalig zur Lizenzaktivierung, und optionaler Fern
- **Die Plattformen in diesem Leitfaden sind Software ohne direkte Zollexposition.** Die Hardware, mit der sie sich verbinden, ist eine andere Sache. Die EU beschränkt seit dem 1. Mai 2026 EU-Fördermittel für Projekte mit Wechselrichtern von Lieferanten, die als Hochrisiko eingestuft sind; das betriff
- Nein. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS und Solar Assistant verbinden sich alle über dieselben lokalen Protokolle (Modbus, MQTT), die die meisten Balkonkraftwerk-Geräte bereitstellen. Home Assistant hat eine große Community und listet über 1.600 Integrationen, was es zu einem verbr
- Die Adapter-Registry listet Fronius 2.2.0 (7.3.2026), SMA Energy Meter 1.4.0 (11.9.2026), Modbus 9.7.0 (6.12.2026) und OpenDTU 4.1.1 (5.11.2026) für Hoymiles-Wechselrichter. Growatt-Adapter haben wir nicht einzeln geprüft. Prüfen Sie Datum des letzten Releases und offene Issues im Adapter-Repository
- Für das Überschuss-Laden von E-Autos ist openWB eine Open-Source-Option mit Lastmanagement (GPL-3.0; laut README braucht die kommerzielle Nutzung die schriftliche Zustimmung von openWB; openWB verkauft auch eigene Wallboxen). Unter den allgemeinen Plattformen können Home Assistant, openHAB und ioBro
- Alle drei sind kostenlos, Open Source und laufen lokal: Home Assistant (Apache 2.0, Python), ioBroker (MIT, Node.js) und openHAB (EPL 2.0, Java). Home Assistant listet über 1.600 Integrationen, ioBroker eine große deutschsprachige Community und ein Adapter-Modell, openHAB ein striktes Regel-Framewor
- Gibt es eine kostenlose Alternative zu Solar Assistant?
- Ja. Home Assistant, openHAB, ioBroker und Node-RED sind kostenlos, die Anbindung des Wechselrichters richten Sie aber selbst ein. Sunalyzer ist ein kostenloses Monitoring-Tool unter MIT-Lizenz, das in Docker läuft und laut README vollständig offline arbeitet. Es unterstützt nur Fronius Symo/Gen24 un
- Solar Assistant vs. Victron Venus OS — was passt?
- Venus OS passt zu Anlagen rund um Victron-Geräte: Es läuft auf GX-Geräten wie dem Cerbo GX, es gibt ein Community-Image für den Raspberry Pi, und es steuert Victron-Hardware nativ. Solar Assistant ist ein kostenpflichtiges Produkt (einmalig 59 €) für Raspberry Pi, Orange Pi oder einen Docker-Host, u
- [Home Assistant installation](https://www.home-assistant.io/installation/) — Empfohlene Hardware; Home Assistant Green, Raspberry Pi 4 oder 5, x86-64
- [Home Assistant: Ende der Produktion von Home Assistant Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — Yellow wird nicht mehr gefertigt; Software-Support läuft weiter
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — Version 2026.12.2 (10.12.2026), Apache-2.0-Lizenz
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — Stabile Version 5.2.5 (18.11.2026), EPL-2.0-Lizenz
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP und seriell, Lesen und Schreiben
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — Version 8.0.2 (16.12.2026), MIT-Lizenz
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — Release-Daten der Adapter Modbus, MQTT, Fronius, SMA und OpenDTU
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — Version v26.11.11 (11.11.2026), GPL-2.0-Lizenz
- [Node-RED releases](https://github.com/node-red/node-red/releases) — Version 5.0.12 (18.12.2026), Apache-2.0-Lizenz
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — Version 0.321.1 (18.12.2026), MIT-Lizenz
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — Sponsor-Token für viele kommerzielle Wallboxen; 50 € pro Jahr oder 150 € lebenslang
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — 59 € einmalig, lebenslange Updates, 30 Tage Testphase
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — Einstellungen über Home Assistant oder MQTT; modellabhängig
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — Stabile Version vom 1.12.2026, Beta 11.12.2026
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — Version v3.86 (2.12.2026)
- [Grafana releases](https://github.com/grafana/grafana/releases) — Version 13.4.0 (8.12.2026), AGPL-3.0-Lizenz
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — Version 1.41.0 (14.12.2026), MIT-Lizenz
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — Version 3.12.3 (23.11.2026)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — MIT für Python-Code, GPLv3 für die C++-Laufzeit; Version 2026.12.1 (16.12.2026)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — Fördermittel-Beschränkung ab 1. Mai 2026; kein Importverbot
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — Optionale Erweiterung, 14 € für ein Jahr; Kern-Updates bleiben kostenlos
- [Solar Assistant ohne Internet](https://solar-assistant.io/help/getting-started/start-device-none) — Internet einmalig zur Aktivierung nötig
- [Venus OS auf dem Raspberry Pi](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — Community-Projekt; Installationsanleitung
- [openWB-Software](https://github.com/openWB/core) — Version 2.4.0 (2.12.2026), GPL-3.0; README zur kommerziellen Nutzung
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — Version 0.33.0 (2.6.2026), MIT-Lizenz; unterstützte Wechselrichter
- [EU nimmt Wechselrichter ins Visier — pv magazine (Englisch)](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — DiversifyEU-Vorschlag, 9.12.2026
- [Website von Home Assistant](https://www.home-assistant.io/) — Anzahl der Integrationen, 18.12.2026
- تعرض Home Assistant على موقعها home-assistant.io أكثر من 1600 تكامل (تم التحقق في 18 ديسمبر 2026) ولها مجتمع كبير، ما يجعلها خياراً افتراضياً شائعاً للأتمتة العامة. وEVCC هي الخيار المخصص إذا كان هدفك شحن السيارة الكهربائية بفائض الطاقة الشمسية. أما ioBroker فهي البديل القوي لمستخدمي منطقة DACH. ولل
- Home Assistant: أكثر من 1600 تكامل مدرجة على موقعها، مجتمع كبير، تحكم نشط وأتمتة — خيار افتراضي شائع
- تعرض Home Assistant على موقعها home-assistant.io أكثر من 1600 تكامل (تم التحقق في 18 ديسمبر 2026) ولها مجتمع كبير — خيار افتراضي شائع لمن يريد أتمتة عامة إضافة إلى مراقبة الطاقة الشمسية.
- **Home Assistant** — مفتوحة المصدر (Apache 2.0)، محلية أولاً، مبنية على Python. أحدث إصدار 2026.12.2 (10 ديسمبر 2026). تعمل على Home Assistant Green أو Raspberry Pi 4 أو 5 أو جهاز x86-64 أو آلة افتراضية؛ أما Home Assistant Yellow فلم يعد يُصنَّع. التكاملات الأساسية مثل SMA وFronius تستعلم من العاكس 
- **openHAB** — مفتوحة المصدر (EPL 2.0)، محلية أولاً، مبنية على Java. أحدث إصدار مستقر 5.2.5 (18 نوفمبر 2026). يقرأ ربط Modbus الرسمي ويكتب عبر Modbus TCP والتسلسلي (RTU)، ويغطي ربط HTTP أجهزة REST. يمكن إعداد Things من واجهة الويب أو من ملفات نصية؛ ويرى كثير من المستخدمين أن منحنى التعلم أشد انحداراً
- **ioBroker** — مفتوحة المصدر (MIT)، محلية أولاً، مبنية على Node.js. js-controller 8.0.2 (16 ديسمبر 2026). لها مجتمع كبير ناطق بالألمانية. المحوّلات: Modbus 9.7.0 (6 ديسمبر 2026)، وMQTT 9.5.2 (15 ديسمبر 2026)، وSMA Energy Meter 1.4.0 (11 سبتمبر 2026)، وFronius 2.2.0 (7 مارس 2026)، وOpenDTU 4.1.1 (5 ن
- **Node-RED** — مفتوحة المصدر (Apache 2.0)، محلية أولاً، محرر تدفقات مرئي مبني على Node.js. أحدث إصدار 5.0.12 (18 ديسمبر 2026). عقد MQTT وHTTP مدمجة؛ أما Modbus TCP/RTU فتأتي من الحزمة المجتمعية node-red-contrib-modbus (5.62.1 بتاريخ 25 أكتوبر 2026). تُستخدم عادة رفيقاً لـ Home Assistant أو ioBroker 
- **EVCC** — مفتوحة المصدر (MIT)، محلية أولاً، وثائقها بالألمانية والإنجليزية. أحدث إصدار 0.321.1 (18 ديسمبر 2026). مصممة للشحن بفائض الطاقة الشمسية للسيارات الكهربائية والمضخات الحرارية وبطاريات المنزل؛ وتعمل مع مئات الأجهزة، منها Fronius وSMA وSungrow وVictron (راجع طرازك في [docs.evcc.io](https://d
- **Solar Assistant** — تجاري (ترخيص مملوك): دفعة واحدة 59 يورو مع تحديثات مدى الحياة وتجربة مجانية 30 يوماً للعاكسات الأقل من 30 كيلوواط؛ ومن 30 كيلوواط فأكثر تُضاف 120 يورو ([solar-assistant.io](https://solar-assistant.io/shop/products/software)، الأسعار باليورو). يعمل من صورة على بطاقة SD في Raspbe
- **Victron Venus OS / Cerbo GX** — مفتوح جزئياً: تنشر Victron بعض الأجزاء على GitHub وتبقي أخرى مغلقة. أحدث إصدار لـ Raspberry Pi 4 هو v3.86 (2 ديسمبر 2026). يُباع على أجهزة GX مثل Cerbo GX وEkrano GX ويُعرض للتنزيل المجاني على Raspberry Pi، حيث هو مشروع مجتمعي تطلب Victron عدم مراجعة قسم الخدمة لديه
- **Grafana + Telegraf + InfluxDB** — حزمة مفتوحة المصدر للمراقبة والتحليل: Grafana 13.4.0 (8 ديسمبر 2026، AGPL-3.0) وTelegraf 1.41.0 (14 ديسمبر 2026، MIT) وInfluxDB 3.12.3 (23 نوفمبر 2026). يجمع Telegraf البيانات عبر اشتراك MQTT أو جلب HTTP أو إضافات إدخال أخرى؛ ويخزّن InfluxDB السلاسل الزمنية؛ ويعرض
- **ESPHome (مستقل)** — مفتوح المصدر (MIT لشيفرة Python وGPLv3 لوقت التشغيل بـ C++)، برنامج ثابت لمتحكمات ESP32 وESP8266. أحدث إصدار 2026.12.1 (16 ديسمبر 2026). ESPHome ليس منصة مراقبة بل جسر: تحمّل على لوحة ESP32 رخيصة برنامجاً ثابتاً يتحدث Modbus RTU عبر مرسل-مستقبل RS-485 ويعرض القيم رسائل MQTT أو 
- 59 يورو مرة؛ وإضافة Pro اختيارية
- جميع إدخالات "يعمل محلياً" هي نعم — هذا هو الأساس المشترك لكل منصة في هذه القائمة. فقراءة جهازك لا تعتمد على سحابة الشركة المصنّعة. لكن الإنترنت لازم للتثبيت والتحديثات، ويحتاجه Solar Assistant مرة واحدة لتفعيل الترخيص، والوصول عن بُعد أو الميزات السحابية الاختيارية تمر عبر خوادم خارجية. الفارق يكمن
- **المنصات في هذا الدليل برمجيات لا تتأثر مباشرة بالرسوم الجمركية.** أما العتاد الذي تتصل به فمسألة أخرى. ويقيّد الاتحاد الأوروبي منذ 1 مايو 2026 التمويل الأوروبي للمشاريع التي تستخدم عاكسات من موردين مصنّفين عالي المخاطر؛ وهذا يخص المشاريع الممولة من المال العام لا المشتريات الخاصة، ولا تقول شيئاً ع
- لا. openHAB وioBroker وEVCC وNode-RED وVictron Venus OS وSolar Assistant تتصل جميعها بنفس البروتوكولات المحلية (Modbus وMQTT) التي تكشفها معظم أجهزة الطاقة الشمسية في الشرفة. Home Assistant لها مجتمع كبير وتعرض أكثر من 1600 تكامل، مما يجعلها خياراً افتراضياً شائعاً، لكنها ليست الخيار الوحيد القابل ل
- يسرد سجل المحوّلات Fronius 2.2.0 (7 مارس 2026) وSMA Energy Meter 1.4.0 (11 سبتمبر 2026) وModbus 9.7.0 (6 ديسمبر 2026) وOpenDTU 4.1.1 (5 نوفمبر 2026) لعاكسات Hoymiles. ولم نتحقق من محوّلات Growatt كلٌّ على حدة. تحقق من تاريخ آخر إصدار والمشكلات المفتوحة في مستودع كل محوّل قبل الاعتماد عليه في التحكم.
- للشحن بالفائض توجد openWB، وهي خيار مفتوح المصدر مع إدارة الأحمال (GPL-3.0؛ ويذكر ملف README أن الاستخدام التجاري يتطلب موافقة خطية من openWB؛ كما تبيع openWB شواحنها الخاصة). ومن المنصات العامة يمكن لـ Home Assistant وopenHAB وioBroker بناء منطق الشحن بالفائض عبر الأتمتة أو القواعد أو النصوص البرمج
- الثلاثة مجانية ومفتوحة المصدر وتعمل محلياً: Home Assistant (Apache 2.0، Python) وioBroker (MIT، Node.js) وopenHAB (EPL 2.0، Java). لدى Home Assistant أكثر من 1600 تكامل مدرجة، ولدى ioBroker مجتمع ألماني كبير ونموذج محوّلات، ولدى openHAB إطار قواعد صارم يرى كثير من المستخدمين أن منحنى تعلمه أشد انحدا
- هل يوجد بديل مجاني لـ Solar Assistant؟
- نعم. Home Assistant وopenHAB وioBroker وNode-RED مجانية، لكنك تُعدّ الاتصال بالعاكس بنفسك. وSunalyzer أداة مراقبة مجانية بترخيص MIT تعمل في Docker، وبحسب ملف README الخاص بها تعمل دون إنترنت بالكامل. وهي لا تدعم إلا Fronius Symo/Gen24 وعاكسات Sunsynk/Deye الهجينة أحادية الطور (أحدث إصدار 0.33.0 بتار
- Solar Assistant أم Victron Venus OS — أيهما يناسبك؟
- يناسب Venus OS الأنظمة المبنية حول معدات Victron: يعمل على أجهزة GX مثل Cerbo GX، وله صورة مجتمعية لـ Raspberry Pi، ويتحكم بعتاد Victron مباشرة. أما Solar Assistant فمنتج مدفوع (59 يورو دفعة واحدة) لـ Raspberry Pi أو Orange Pi أو مضيف Docker، يدعم علامات عاكسات كثيرة ولا يغيّر الإعدادات إلا في الطرا
- [Home Assistant installation](https://www.home-assistant.io/installation/) — العتاد الموصى به: Home Assistant Green وRaspberry Pi 4 أو 5 وx86-64
- [Home Assistant: إنهاء إنتاج Home Assistant Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — توقف تصنيع Yellow؛ ويستمر دعم البرمجيات
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — الإصدار 2026.12.2 (10 ديسمبر 2026)، ترخيص Apache 2.0
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — الإصدار المستقر 5.2.5 (18 نوفمبر 2026)، ترخيص EPL 2.0
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP والتسلسلي، قراءة وكتابة
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — الإصدار 8.0.2 (16 ديسمبر 2026)، ترخيص MIT
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — تواريخ إصدار محوّلات Modbus وMQTT وFronius وSMA وOpenDTU
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — الإصدار v26.11.11 (11 نوفمبر 2026)، ترخيص GPL-2.0
- [Node-RED releases](https://github.com/node-red/node-red/releases) — الإصدار 5.0.12 (18 ديسمبر 2026)، ترخيص Apache 2.0
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — الإصدار 0.321.1 (18 ديسمبر 2026)، ترخيص MIT
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — رمز راعٍ لكثير من الشواحن التجارية؛ 50 يورو سنوياً أو 150 يورو مدى الحياة
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — 59 يورو دفعة واحدة، تحديثات مدى الحياة، تجربة 30 يوماً
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — كتابة الإعدادات من Home Assistant أو MQTT؛ بحسب الطراز
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — إصدار مستقر بتاريخ 1 ديسمبر 2026، تجريبي في 11 ديسمبر 2026
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — الإصدار v3.86 (2 ديسمبر 2026)
- [Grafana releases](https://github.com/grafana/grafana/releases) — الإصدار 13.4.0 (8 ديسمبر 2026)، ترخيص AGPL-3.0
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — الإصدار 1.41.0 (14 ديسمبر 2026)، ترخيص MIT
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — الإصدار 3.12.3 (23 نوفمبر 2026)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — MIT لشيفرة Python وGPLv3 لوقت التشغيل بـ C++؛ الإصدار 2026.12.1 (16 ديسمبر 2026)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — قيد على التمويل اعتباراً من 1 مايو 2026؛ وليس حظر استيراد
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — إضافة اختيارية، 14 يورو لسنة؛ وتبقى التحديثات الأساسية مجانية
- [Solar Assistant دون إنترنت](https://solar-assistant.io/help/getting-started/start-device-none) — يلزم الإنترنت مرة واحدة للتفعيل
- [Venus OS على Raspberry Pi](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — مشروع مجتمعي؛ دليل التثبيت
- [برنامج openWB](https://github.com/openWB/core) — الإصدار 2.4.0 (2 ديسمبر 2026)، GPL-3.0؛ ملف README بشأن الاستخدام التجاري
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — الإصدار 0.33.0 (2 يونيو 2026)، ترخيص MIT؛ العاكسات المدعومة
- [الاتحاد الأوروبي يستهدف عاكسات الطاقة الشمسية — pv magazine (بالإنجليزية)](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — مقترح DiversifyEU، 9 ديسمبر 2026
- [موقع Home Assistant](https://www.home-assistant.io/) — عدد التكاملات، 18 ديسمبر 2026
- Home Assistant lista más de 1.600 integraciones en home-assistant.io (consultado el 18 de diciembre de 2026) y tiene una comunidad grande, por lo que es una opción predeterminada habitual para la automatización general. EVCC es la opción específica si tu objetivo es cargar el coche eléctrico con exc
- Home Assistant: más de 1.600 integraciones listadas en su propio sitio, comunidad grande, control activo + automatización — opción predeterminada habitual
- Home Assistant lista más de 1.600 integraciones en home-assistant.io (consultado el 18 de diciembre de 2026) y tiene una comunidad grande — opción predeterminada habitual para quien quiera automatización general más monitoreo solar.
- **Home Assistant** — Código abierto (Apache 2.0), pensado para uso local, basado en Python. Última versión 2026.12.2 (10 dic 2026). Funciona en Home Assistant Green, una Raspberry Pi 4 o 5, un equipo x86-64 o una máquina virtual; Home Assistant Yellow ya no se fabrica. Integraciones nativas como SMA
- **openHAB** — Código abierto (EPL 2.0), pensado para uso local, basado en Java. Última versión estable 5.2.5 (18 nov 2026). El binding oficial de Modbus lee y escribe por Modbus TCP y serie (RTU), y un binding HTTP cubre dispositivos REST. Los Things se configuran en la interfaz web o en archivos de
- **ioBroker** — Código abierto (MIT), pensado para uso local, basado en Node.js. js-controller 8.0.2 (16 dic 2026). Tiene una gran comunidad en alemán. Adaptadores: Modbus 9.7.0 (6 dic 2026), MQTT 9.5.2 (15 dic 2026), SMA Energy Meter 1.4.0 (11 sep 2026), Fronius 2.2.0 (7 mar 2026) y OpenDTU 4.1.1 (5
- **Node-RED** — Código abierto (Apache 2.0), pensado para uso local, editor visual de flujos basado en Node.js. Última versión 5.0.12 (18 dic 2026). Los nodos MQTT y HTTP vienen incluidos; Modbus TCP/RTU llega con el paquete comunitario node-red-contrib-modbus (5.62.1, 25 oct 2026). Suele ser un comp
- **EVCC** — Código abierto (MIT), pensado para uso local, documentación en alemán e inglés. Última versión 0.321.1 (18 dic 2026). Diseñado para cargar con excedente fotovoltaico vehículos eléctricos, bombas de calor y baterías domésticas; funciona con cientos de dispositivos, entre ellos Fronius, SMA
- **Solar Assistant** — Comercial (licencia propietaria): 59 € de pago único con actualizaciones de por vida y 30 días de prueba gratuita para inversores de menos de 30 kW; desde 30 kW cuesta 120 € más ([solar-assistant.io](https://solar-assistant.io/shop/products/software)). Se ejecuta desde una imag
- **Victron Venus OS / Cerbo GX** — En parte de código abierto: Victron publica algunas partes en GitHub y mantiene otras cerradas. Última versión para Raspberry Pi 4 v3.86 (2 dic 2026). Se vende en dispositivos GX como el Cerbo GX y el Ekrano GX y se ofrece como descarga gratuita para Raspberry Pi, d
- **Grafana + Telegraf + InfluxDB** — Pila de código abierto para monitoreo y análisis: Grafana 13.4.0 (8 dic 2026, AGPL-3.0), Telegraf 1.41.0 (14 dic 2026, MIT) e InfluxDB 3.12.3 (23 nov 2026). Telegraf recoge datos mediante suscripción MQTT, consulta HTTP u otros plugins de entrada; InfluxDB almacen
- **ESPHome (independiente)** — Código abierto (MIT para el código Python, GPLv3 para el runtime C++), firmware para microcontroladores ESP32 y ESP8266. Última versión 2026.12.1 (16 dic 2026). ESPHome no es una plataforma de monitoreo sino un puente: se flashea una placa ESP32 económica con firmware q
- 59 € único; complemento Pro opcional
- Todos los registros "Funciona localmente" son Sí — esa es la premisa compartida de todas las plataformas de esta lista. Leer tu equipo no depende de la nube de un fabricante. Aun así se necesita internet para la instalación y las actualizaciones, Solar Assistant lo necesita una vez para activar la l
- **Las plataformas de esta guía son software sin exposición directa a aranceles.** El hardware al que se conectan es otra cosa. Desde el 1 de mayo de 2026 la UE restringe la financiación europea de proyectos que usan inversores de proveedores clasificados como de alto riesgo; esto afecta a proyectos 
- No. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS y Solar Assistant se conectan todos mediante los mismos protocolos locales (Modbus, MQTT) que expone la mayoría del hardware de solar de balcón. Home Assistant tiene una comunidad grande y lista más de 1.600 integraciones, lo que lo convierte e
- El registro de adaptadores lista Fronius 2.2.0 (7 mar 2026), SMA Energy Meter 1.4.0 (11 sep 2026), Modbus 9.7.0 (6 dic 2026) y OpenDTU 4.1.1 (5 nov 2026) para inversores Hoymiles. No hemos verificado individualmente los adaptadores de Growatt. Comprueba la fecha de la última versión y las incidencia
- Para cargar el coche con excedente, openWB es una opción de código abierto con gestión de carga (GPL-3.0; su README indica que el uso comercial requiere el consentimiento escrito de openWB; openWB también vende sus propios cargadores). Entre las plataformas generales, Home Assistant, openHAB e ioBro
- Los tres son gratuitos, de código abierto y funcionan en local: Home Assistant (Apache 2.0, Python), ioBroker (MIT, Node.js) y openHAB (EPL 2.0, Java). Home Assistant lista más de 1.600 integraciones, ioBroker una gran comunidad en alemán y un modelo de adaptadores, y openHAB un marco de reglas estr
- ¿Hay una alternativa gratuita a Solar Assistant?
- Sí. Home Assistant, openHAB, ioBroker y Node-RED son gratuitos, pero la conexión con el inversor la configuras tú. Sunalyzer es una herramienta de monitoreo gratuita con licencia MIT que funciona en Docker y, según su README, trabaja totalmente sin conexión. Solo es compatible con Fronius Symo/Gen24
- Solar Assistant o Victron Venus OS: ¿cuál encaja?
- Venus OS encaja en sistemas construidos en torno a equipos Victron: funciona en dispositivos GX como el Cerbo GX, tiene una imagen comunitaria para Raspberry Pi y controla el hardware Victron de forma nativa. Solar Assistant es un producto de pago (59 € de pago único) para Raspberry Pi, Orange Pi o 
- [Home Assistant installation](https://www.home-assistant.io/installation/) — Hardware recomendado; Home Assistant Green, Raspberry Pi 4 o 5, x86-64
- [Home Assistant: fin de producción de Home Assistant Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — Yellow ya no se fabrica; el soporte de software continúa
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — Versión 2026.12.2 (10 dic 2026), licencia Apache 2.0
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — Versión estable 5.2.5 (18 nov 2026), licencia EPL 2.0
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP y serie, lectura y escritura
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — Versión 8.0.2 (16 dic 2026), licencia MIT
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — Fechas de publicación de los adaptadores Modbus, MQTT, Fronius, SMA y OpenDTU
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — Versión v26.11.11 (11 nov 2026), licencia GPL-2.0
- [Node-RED releases](https://github.com/node-red/node-red/releases) — Versión 5.0.12 (18 dic 2026), licencia Apache 2.0
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — Versión 0.321.1 (18 dic 2026), licencia MIT
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — Token de patrocinador para muchos cargadores comerciales; 50 € al año o 150 € de por vida
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — 59 € de pago único, actualizaciones de por vida, prueba de 30 días
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — Ajustes escritos desde Home Assistant o MQTT; según el modelo
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — Versión estable del 1 dic 2026, beta del 11 dic 2026
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — Versión v3.86 (2 dic 2026)
- [Grafana releases](https://github.com/grafana/grafana/releases) — Versión 13.4.0 (8 dic 2026), licencia AGPL-3.0
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — Versión 1.41.0 (14 dic 2026), licencia MIT
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — Versión 3.12.3 (23 nov 2026)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — MIT para el código Python, GPLv3 para el runtime C++; versión 2026.12.1 (16 dic 2026)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — Restricción de financiación desde el 1 de mayo de 2026; no es una prohibición de importación
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — Complemento opcional, 14 € por un año; las actualizaciones principales siguen gratis
- [Solar Assistant sin internet](https://solar-assistant.io/help/getting-started/start-device-none) — Se necesita internet una vez para la activación
- [Venus OS en Raspberry Pi](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — Proyecto comunitario; guía de instalación
- [Software openWB](https://github.com/openWB/core) — Versión 2.4.0 (2 dic 2026), GPL-3.0; README sobre uso comercial
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — Versión 0.33.0 (2 jun 2026), licencia MIT; inversores compatibles
- [La UE apunta a los inversores solares — pv magazine (en inglés)](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — Propuesta DiversifyEU, 9 dic 2026
- [Sitio web de Home Assistant](https://www.home-assistant.io/) — Número de integraciones, 18 dic 2026
- Home Assistant liste plus de 1 600 intégrations sur home-assistant.io (consulté le 18 décembre 2026) et dispose d\'une grande communauté, ce qui en fait un choix par défaut courant pour l\'automatisation générale. EVCC est l\'option dédiée si la recharge du véhicule électrique avec le surplus solair
- Home Assistant : plus de 1 600 intégrations listées sur son propre site, grande communauté, contrôle actif et automatisation — choix par défaut courant
- Home Assistant liste plus de 1 600 intégrations sur home-assistant.io (consulté le 18 décembre 2026) et dispose d\'une grande communauté — choix par défaut courant pour quiconque souhaite automatisation généraliste et monitoring solaire.
- **Home Assistant** — Open source (Apache 2.0), conçu pour le local, basé sur Python. Dernière version 2026.12.2 (10 déc. 2026). Fonctionne sur Home Assistant Green, un Raspberry Pi 4 ou 5, une machine x86-64 ou une VM ; Home Assistant Yellow n\'est plus fabriqué. Des intégrations natives comme SMA e
- **openHAB** — Open source (EPL 2.0), conçu pour le local, basé sur Java. Dernière version stable 5.2.5 (18 nov. 2026). Le binding Modbus officiel lit et écrit en Modbus TCP et en série (RTU), et un binding HTTP couvre les appareils REST. Les Things se configurent dans l\'interface web ou dans des fi
- **ioBroker** — Open source (MIT), conçu pour le local, basé sur Node.js. js-controller 8.0.2 (16 déc. 2026). Il dispose d\'une grande communauté germanophone. Adaptateurs : Modbus 9.7.0 (6 déc. 2026), MQTT 9.5.2 (15 déc. 2026), SMA Energy Meter 1.4.0 (11 sept. 2026), Fronius 2.2.0 (7 mars 2026) et O
- **Node-RED** — Open source (Apache 2.0), conçu pour le local, éditeur de flux visuel basé sur Node.js. Dernière version 5.0.12 (18 déc. 2026). Les nœuds MQTT et HTTP sont intégrés ; Modbus TCP/RTU vient du paquet communautaire node-red-contrib-modbus (5.62.1, 25 oct. 2026). Généralement un complémen
- **EVCC** — Open source (MIT), conçu pour le local, documentation en allemand et en anglais. Dernière version 0.321.1 (18 déc. 2026). Conçu pour la recharge avec le surplus PV des véhicules électriques, pompes à chaleur et batteries domestiques ; fonctionne avec des centaines d\'appareils, dont Froni
- **Solar Assistant** — Commercial (licence propriétaire) : 59 € en une fois avec mises à jour à vie et 30 jours d\'essai gratuit pour les onduleurs de moins de 30 kW ; 120 € de plus à partir de 30 kW ([solar-assistant.io](https://solar-assistant.io/shop/products/software)). Fonctionne depuis une imag
- **Victron Venus OS / Cerbo GX** — En partie open source : Victron publie certaines parties sur GitHub et garde les autres fermées. Dernière version Raspberry Pi 4 v3.86 (2 déc. 2026). Vendu sur des appareils GX comme le Cerbo GX et l\'Ekrano GX et proposé en téléchargement gratuit pour Raspberry Pi,
- **Grafana + Telegraf + InfluxDB** — Pile open source de suivi et d\'analyse : Grafana 13.4.0 (8 déc. 2026, AGPL-3.0), Telegraf 1.41.0 (14 déc. 2026, MIT) et InfluxDB 3.12.3 (23 nov. 2026). Telegraf collecte les données par abonnement MQTT, requête HTTP ou d\'autres plugins d\'entrée ; InfluxDB stock
- **ESPHome (autonome)** — Open source (MIT pour le code Python, GPLv3 pour le runtime C++), firmware pour microcontrôleurs ESP32 et ESP8266. Dernière version 2026.12.1 (16 déc. 2026). ESPHome n\'est pas une plateforme de suivi mais un pont : vous flashez une carte ESP32 bon marché avec un firmware qu
- 59 € une fois ; option Pro facultative
- Toutes les entrées "Fonctionne localement" sont Oui — c\'est la prémisse partagée par toutes les plateformes de cette liste. La lecture de votre appareil ne dépend d\'aucun cloud fabricant. Internet reste nécessaire pour l\'installation et les mises à jour, Solar Assistant en a besoin une fois pour 
- **Les plateformes de ce guide sont des logiciels sans exposition directe aux droits de douane.** Le matériel auquel elles se connectent est une autre affaire . Depuis le 1er mai 2026, l\'UE restreint les financements européens pour les projets utilisant des onduleurs de fournisseurs classés à haut r
- Non. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS et Solar Assistant se connectent tous via les mêmes protocoles locaux (Modbus, MQTT) qu\'expose la plupart du matériel solaire balcon. Home Assistant dispose d\'une grande communauté et liste plus de 1 600 intégrations, ce qui en fait un choix
- Le registre d\'adaptateurs liste Fronius 2.2.0 (7 mars 2026), SMA Energy Meter 1.4.0 (11 sept. 2026), Modbus 9.7.0 (6 déc. 2026) et OpenDTU 4.1.1 (5 nov. 2026) pour les onduleurs Hoymiles. Nous n\'avons pas vérifié individuellement les adaptateurs Growatt. Vérifiez la date de la dernière publication
- Pour la recharge au surplus, openWB est une option open source avec gestion de charge (GPL-3.0 ; son README indique que l\'usage commercial exige l\'accord écrit d\'openWB ; openWB vend aussi ses propres bornes). Parmi les plateformes générales, Home Assistant, openHAB et ioBroker peuvent construire
- Les trois sont gratuits, open source et fonctionnent en local : Home Assistant (Apache 2.0, Python), ioBroker (MIT, Node.js) et openHAB (EPL 2.0, Java). Home Assistant liste plus de 1 600 intégrations, ioBroker une grande communauté germanophone et un modèle d\'adaptateurs, openHAB un cadre de règle
- Existe-t-il une alternative gratuite à Solar Assistant ?
- Oui. Home Assistant, openHAB, ioBroker et Node-RED sont gratuits, mais vous configurez vous-même la liaison avec l\'onduleur. Sunalyzer est un outil de suivi gratuit sous licence MIT qui tourne dans Docker et qui, d\'après son README, fonctionne entièrement hors ligne. Il ne prend en charge que les 
- Solar Assistant ou Victron Venus OS : lequel choisir ?
- Venus OS convient aux installations construites autour d\'équipements Victron : il tourne sur des appareils GX comme le Cerbo GX, propose une image communautaire pour Raspberry Pi et pilote nativement le matériel Victron. Solar Assistant est un produit payant (59 € en une fois) pour Raspberry Pi, Or
- [Home Assistant installation](https://www.home-assistant.io/installation/) — Matériel recommandé ; Home Assistant Green, Raspberry Pi 4 ou 5, x86-64
- [Home Assistant : fin de production de Home Assistant Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — Yellow n\'est plus fabriqué ; le support logiciel continue
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — Version 2026.12.2 (10 déc. 2026), licence Apache 2.0
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — Version stable 5.2.5 (18 nov. 2026), licence EPL 2.0
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP et série, lecture et écriture
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — Version 8.0.2 (16 déc. 2026), licence MIT
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — Dates de publication des adaptateurs Modbus, MQTT, Fronius, SMA et OpenDTU
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — Version v26.11.11 (11 nov. 2026), licence GPL-2.0
- [Node-RED releases](https://github.com/node-red/node-red/releases) — Version 5.0.12 (18 déc. 2026), licence Apache 2.0
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — Version 0.321.1 (18 déc. 2026), licence MIT
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — Jeton de sponsor pour beaucoup de bornes commerciales ; 50 € par an ou 150 € à vie
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — 59 € en une fois, mises à jour à vie, essai de 30 jours
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — Réglages écrits depuis Home Assistant ou MQTT ; selon le modèle
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — Version stable du 1 déc. 2026, bêta du 11 déc. 2026
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — Version v3.86 (2 déc. 2026)
- [Grafana releases](https://github.com/grafana/grafana/releases) — Version 13.4.0 (8 déc. 2026), licence AGPL-3.0
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — Version 1.41.0 (14 déc. 2026), licence MIT
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — Version 3.12.3 (23 nov. 2026)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — MIT pour le code Python, GPLv3 pour le runtime C++ ; version 2026.12.1 (16 déc. 2026)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — Restriction de financement dès le 1er mai 2026 ; pas une interdiction d\'importation
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — Option facultative, 14 € pour un an ; les mises à jour de base restent gratuites
- [Solar Assistant sans internet](https://solar-assistant.io/help/getting-started/start-device-none) — Internet nécessaire une fois pour l\'activation
- [Venus OS sur Raspberry Pi](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — Projet communautaire ; guide d\'installation
- [Logiciel openWB](https://github.com/openWB/core) — Version 2.4.0 (2 déc. 2026), GPL-3.0 ; README sur l\'usage commercial
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — Version 0.33.0 (2 juin 2026), licence MIT ; onduleurs pris en charge
- [L\'UE cible les onduleurs solaires — pv magazine (en anglais)](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — Proposition DiversifyEU, 9 déc. 2026
- [Site de Home Assistant](https://www.home-assistant.io/) — Nombre d\'intégrations, 18 déc. 2026
- Home Assistantは公式サイトhome-assistant.ioで1,600以上のインテグレーションを掲載し（2026年12月18日確認）、コミュニティも大きいため、汎用的な自動化の定番になっています。余剰電力でEVを充電したいならEVCCが専用の選択肢です。ioBrokerはDACH圏ユーザー向けの有力な代替です。手間を抑えたモニタリングなら、Solar Assistant（商用、買い切り€59）かGrafana/InfluxDBスタック（オープンソース）が簡単です。
- Home Assistant：公式サイトに1,600以上のインテグレーション掲載、大きなコミュニティ、能動的制御と自動化 — 定番の選択肢
- Home Assistantはhome-assistant.ioで1,600以上のインテグレーションを掲載し（2026年12月18日確認）、コミュニティも大きい — 汎用自動化と太陽光モニタリングを求める人の定番の選択肢です。
- **Home Assistant** — オープンソース（Apache 2.0）、ローカル重視、Pythonベース。最新リリースは2026.12.2（2026年12月10日）。Home Assistant Green、Raspberry Pi 4/5、x86-64マシン、VMで動作します。Home Assistant Yellowはすでに製造終了です。SMAやFroniusなどの標準連携はローカルネットワーク上のインバーターを取得し、Modbus、MQTT、RESTにも対応します。お使いのモデルは連携リストで確認してください。*例*：ローカルAPIを備えたZendure SolarFlowのモ
- **openHAB** — オープンソース（EPL 2.0）、ローカル重視、Javaベース。最新の安定版は5.2.5（2026年11月18日）。公式Modbusバインディングは、Modbus TCPとシリアル（RTU）で読み書きでき、HTTPバインディングでRESTデバイスにも対応します。ThingsはウェブUIでもテキストファイルでも設定でき、多くのユーザーはHome AssistantやioBrokerより学習曲線が急だと感じています。*例*：FroniusインバーターのローカルSolar APIを10秒ごとに取得し、蓄熱ヒーターのスケジュールを正午の発電ピークに合わせるルールを実行。*向
- **ioBroker** — オープンソース（MIT）、ローカル重視、Node.jsベース。js-controller 8.0.2（2026年12月16日）。ドイツ語圏の大きなコミュニティがあります。アダプター：Modbus 9.7.0（2026年12月6日）、MQTT 9.5.2（2026年12月15日）、SMA Energy Meter 1.4.0（2026年9月11日）、Fronius 2.2.0（2026年3月7日）、OpenDTU 4.1.1（2026年11月5日。[OpenDTU](https://github.com/tbnobody/OpenDTU)デバイス経由でHoymile
- **Node-RED** — オープンソース（Apache 2.0）、ローカル重視、Node.jsベースのビジュアルフローエディター。最新リリースは5.0.12（2026年12月18日）。MQTTとHTTPのノードは標準搭載で、Modbus TCP/RTUはコミュニティパッケージnode-red-contrib-modbus（5.62.1、2026年10月25日）で利用します。単独のプラットフォームというより、Home AssistantやioBrokerと組み合わせてデータ変換や自動化を担うのが一般的です。*例*：HoymilesマイクロインバーターのデータをMQTTで取得し、15分平均を計
- **EVCC** — オープンソース（MIT）、ローカル重視、ドキュメントはドイツ語と英語。最新リリースは0.321.1（2026年12月18日）。EV、ヒートポンプ、家庭用蓄電池をPV余剰で充電するための仕組みで、Fronius、SMA、Sungrow、Victronなど数百台のデバイスに対応します（お使いのモデルは[docs.evcc.io](https://docs.evcc.io)で確認）。ソフトウェアは無料ですが、多くの商用EV充電器にはスポンサートークン（年€50または永久€150、[EVCCスポンサーシップのページ](https://docs.evcc.io/en/sponsor
- **Solar Assistant** — 商用（独自ライセンス）：30kW未満のインバーターは買い切り€59、永久アップデート付き、30日間無料トライアルあり。30kW以上は€120追加です（[solar-assistant.io](https://solar-assistant.io/shop/products/software)、ユーロ表示）。Raspberry PiまたはOrange Pi 3 LTSにSDカードイメージで導入します。2026年12月1日のリリースからは、64ビットLinuxのPC、サーバー、NAS、仮想マシンにDockerでも導入できます。最新の安定版は2026年12
- **Victron Venus OS / Cerbo GX** — 一部がオープンソース：Victronは一部をGitHubで公開し、それ以外は非公開です。Raspberry Pi 4向けの最新リリースはv3.86（2026年12月2日）。Cerbo GXやEkrano GXなどのGXデバイスで販売され、Raspberry Pi向けには無料ダウンロードとして提供されますが、こちらはコミュニティによる取り組みで、Victronは自社のサービス部門に問い合わせないよう求めています（[Venus OSのwiki](https://github.com/victronenergy/venus/wiki
- **Grafana + Telegraf + InfluxDB** — オープンソースのモニタリング・分析スタック：Grafana 13.4.0（2026年12月8日、AGPL-3.0）、Telegraf 1.41.0（2026年12月14日、MIT）、InfluxDB 3.12.3（2026年11月23日）。TelegrafはMQTT購読、HTTP取得などの入力プラグインでデータを収集し、InfluxDBが時系列データを保存、Grafanaが可視化します。**自動化や制御の機能はなく、分析とダッシュボード専用です。** *例*：TelegrafがSolar AssistantのMQTTトピッ
- **ESPHome（単体）** — オープンソース（PythonコードはMIT、C++ランタイムはGPLv3）、ESP32・ESP8266マイコン向けファームウェア。最新リリースは2026.12.1（2026年12月16日）。ESPHomeはモニタリング基盤ではなくブリッジです。安価なESP32ボードに、RS-485トランシーバー経由でModbus RTUを話すファームウェアを書き込み、値をMQTTメッセージまたはHome AssistantのネイティブAPIデバイスとして公開します。*例*：インバーターにModbus RS-485ポートしかない場合、RS-485トランシーバーモジュール付きの
- 「ローカル動作」の欄はすべて「はい」です — これはリスト内すべてのプラットフォームの共通前提です。機器の読み取りはメーカーのクラウドに依存しません。ただし導入と更新にはインターネットが必要で、Solar Assistantはライセンス認証に一度だけ接続を要し、任意のリモートアクセスやクラウド機能は外部サーバーを経由します。違いはデータが届いた後で各プラットフォームが何をするかにあります。
- **本ガイドのプラットフォームはソフトウェアであり、関税の直接の影響を受けません。** 接続先のハードウェアについては別の話です。EUは2026年5月1日から、高リスクと分類された供給元のインバーターを使うプロジェクトへのEU資金提供を制限しています。対象は公的資金のプロジェクトで、個人の購入は対象外で、本ガイドに挙げたどのブランドについても何も述べていません（[pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers
- いいえ。openHAB、ioBroker、EVCC、Node-RED、Victron Venus OS、Solar Assistant はいずれも、ほとんどのバルコニー太陽光ハードウェアが公開している同じローカルプロトコル（Modbus、MQTT）で接続します。Home Assistant はコミュニティが大きく、1,600以上のインテグレーションを掲載しているため定番となっていますが、唯一の有効な選択肢ではありません。
- アダプターレジストリには、Fronius 2.2.0（2026年3月7日）、SMA Energy Meter 1.4.0（2026年9月11日）、Modbus 9.7.0（2026年12月6日）、Hoymilesインバーター向けのOpenDTU 4.1.1（2026年11月5日）があります。Growatt用アダプターは個別には確認していません。制御に使う前に、各アダプターのリポジトリで最終リリース日と未解決のIssueを確認してください。
- EVの余剰充電には、負荷管理機能を持つオープンソースのopenWBがあります（GPL-3.0。READMEによると商用利用にはopenWBの書面による同意が必要で、openWBは自社の充電器も販売しています）。汎用プラットフォームでは、Home Assistant、openHAB、ioBrokerが、オートメーション、ルール、スクリプトで余剰充電のロジックを組めますが、そのロジックは自分で書いて保守する必要があります。EVCC自体は無料ソフトウェアで、スポンサートークンが必要なのは多くの商用充電器だけです（年€50または永久€150）。乗り換える前に、EVCCのデバイス一覧でお使いの充電器を確
- 3つとも無料のオープンソースで、ローカルで動作します。Home Assistant（Apache 2.0、Python）、ioBroker（MIT、Node.js）、openHAB（EPL 2.0、Java）です。Home Assistantは1,600以上のインテグレーションを掲載し、ioBrokerはドイツ語圏の大きなコミュニティとアダプター方式、openHABは厳格なルールの枠組みで、多くのユーザーが学習曲線は急だと感じています。いずれもModbusとMQTTで接続するため、選択はエコシステムと手間で決まり、接続できるデバイスの範囲では決まりません。
- Solar Assistantの無料の代替はありますか？
- はい。Home Assistant、openHAB、ioBroker、Node-REDは無料ですが、インバーターとの接続は自分で設定します。SunalyzerはMITライセンスの無料モニタリングツールで、Dockerで動作し、READMEによれば完全にオフラインで使えます。対応するのはFronius Symo/Gen24と単相のSunsynk/Deyeハイブリッドインバーターだけです（最新リリースは0.33.0、2026年6月2日。リポジトリは2026年10月5日に更新）。
- Solar AssistantとVictron Venus OSはどちらが向いていますか？
- Venus OSはVictron機器を中心としたシステム向けです。Cerbo GXなどのGXデバイスで動作し、Raspberry Pi向けのコミュニティイメージがあり、Victron機器をネイティブに制御します。Solar AssistantはRaspberry Pi、Orange Pi、Dockerホスト向けの有料製品（買い切り€59）で、多くのインバーターメーカーに対応しますが、設定を変更できるのは対応モデルだけです。選ぶ前に、それぞれの互換性一覧でお使いのインバーターを確認してください。
- [Home Assistant installation](https://www.home-assistant.io/installation/)：推奨ハードウェア：Home Assistant Green、Raspberry Pi 4/5、x86-64
- [Home Assistant：Home Assistant Yellowの製造終了](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/)：Yellowは製造終了。ソフトウェアのサポートは継続
- [Home Assistant releases](https://github.com/home-assistant/core/releases)：リリース2026.12.2（2026年12月10日）、Apache 2.0ライセンス
- [openHAB releases](https://github.com/openhab/openhab-distro/releases)：安定版5.2.5（2026年11月18日）、EPL 2.0ライセンス
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/)：Modbus TCPとシリアル、読み書き
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases)：リリース8.0.2（2026年12月16日）、MITライセンス
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius)：Modbus、MQTT、Fronius、SMA、OpenDTUアダプターのリリース日
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases)：リリースv26.11.11（2026年11月11日）、GPL-2.0ライセンス
- [Node-RED releases](https://github.com/node-red/node-red/releases)：リリース5.0.12（2026年12月18日）、Apache 2.0ライセンス
- [EVCC releases](https://github.com/evcc-io/evcc/releases)：リリース0.321.1（2026年12月18日）、MITライセンス
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship)：多くの商用充電器でスポンサートークンが必要。年€50または永久€150
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software)：買い切り€59、永久アップデート、30日間トライアル
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings)：Home AssistantまたはMQTTから設定を書き込み。モデルによる
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog)：安定版2026年12月1日、ベータ版2026年12月11日
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/)：リリースv3.86（2026年12月2日）
- [Grafana releases](https://github.com/grafana/grafana/releases)：リリース13.4.0（2026年12月8日）、AGPL-3.0ライセンス
- [Telegraf releases](https://github.com/influxdata/telegraf/releases)：リリース1.41.0（2026年12月14日）、MITライセンス
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases)：リリース3.12.3（2026年11月23日）
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE)：PythonコードはMIT、C++ランタイムはGPLv3。リリース2026.12.1（2026年12月16日）
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/)：2026年5月1日からの資金提供制限。輸入禁止ではない
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro)：任意の追加機能、1年€14。基本のアップデートは無料
- [インターネットなしでのSolar Assistant](https://solar-assistant.io/help/getting-started/start-device-none)：認証に一度だけインターネットが必要
- [Raspberry Pi版Venus OS](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image)：コミュニティによる取り組み。導入手順
- [openWBソフトウェア](https://github.com/openWB/core)：バージョン2.4.0（2026年12月2日）、GPL-3.0。商用利用に関するREADME
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer)：リリース0.33.0（2026年6月2日）、MITライセンス。対応インバーター
- [EUが太陽光インバーターを対象に（pv magazine、英語）](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/)：DiversifyEU案、2026年12月9日
- [Home Assistant公式サイト](https://www.home-assistant.io/)：インテグレーション数、2026年12月18日
- Home Assistant는 home-assistant.io에 1,600개 이상의 통합을 게시하고 있고(2026년 12월 18일 확인) 커뮤니티도 커서 범용 자동화의 일반적인 기본 선택지입니다. 태양광 잉여 전력으로 전기차를 충전하는 것이 목표라면 EVCC가 전용 선택지입니다. ioBroker는 DACH 사용자에게 강력한 대안입니다. 설정을 최소화한 모니터링에는 Solar Assistant(상용, 1회 €59)나 Grafana/InfluxDB 스택(오픈소스)이 더 간단합니다.
- Home Assistant: 공식 사이트에 1,600개 이상의 통합 게시, 큰 커뮤니티, 능동적 제어 및 자동화 — 일반적인 기본 선택지
- Home Assistant는 home-assistant.io에 1,600개 이상의 통합을 게시하고 있으며(2026년 12월 18일 확인) 커뮤니티도 큽니다 — 범용 자동화와 태양광 모니터링을 원하는 분께 일반적인 기본 선택지입니다.
- **Home Assistant** — 오픈소스(Apache 2.0), 로컬 우선, Python 기반. 최신 릴리스 2026.12.2(2026년 12월 10일). Home Assistant Green, Raspberry Pi 4 또는 5, x86-64 장비, VM에서 실행됩니다. Home Assistant Yellow는 더 이상 생산되지 않습니다. SMA, Fronius 같은 기본 연동은 로컬 네트워크의 인버터를 폴링하며 Modbus, MQTT, REST도 지원합니다. 정확한 모델은 연동 목록에서 확인하세요. *예시*: 로컬 API를
- **openHAB** — 오픈소스(EPL 2.0), 로컬 우선, Java 기반. 최신 안정 릴리스 5.2.5(2026년 11월 18일). 공식 Modbus 바인딩은 Modbus TCP와 시리얼(RTU)로 읽기와 쓰기를 지원하고, HTTP 바인딩은 REST 기기를 다룹니다. Things는 웹 UI나 텍스트 파일로 설정할 수 있으며, 많은 사용자가 학습 곡선이 Home Assistant나 ioBroker보다 가파르다고 느낍니다. *예시*: Fronius 인버터의 로컬 Solar API를 10초마다 폴링하고, 규칙으로 온수 버퍼 히터 일
- **ioBroker** — 오픈소스(MIT), 로컬 우선, Node.js 기반. js-controller 8.0.2(2026년 12월 16일). 독일어권 커뮤니티가 큽니다. 어댑터: Modbus 9.7.0(2026년 12월 6일), MQTT 9.5.2(2026년 12월 15일), SMA Energy Meter 1.4.0(2026년 9월 11일), Fronius 2.2.0(2026년 3월 7일), OpenDTU 4.1.1(2026년 11월 5일, [OpenDTU](https://github.com/tbnobody/OpenDTU) 장치
- **Node-RED** — 오픈소스(Apache 2.0), 로컬 우선, Node.js 기반 시각적 플로우 편집기. 최신 릴리스 5.0.12(2026년 12월 18일). MQTT와 HTTP 노드는 내장되어 있고, Modbus TCP/RTU는 커뮤니티 패키지 node-red-contrib-modbus(5.62.1, 2026년 10월 25일)로 제공됩니다. 독립 플랫폼이라기보다 Home Assistant나 ioBroker의 데이터 변환·자동화 보조 도구로 쓰는 경우가 많습니다. *예시*: Hoymiles 마이크로 인버터 데이터를 MQTT
- **EVCC** — 오픈소스(MIT), 로컬 우선, 문서는 독일어와 영어 제공. 최신 릴리스 0.321.1(2026년 12월 18일). 전기차, 히트펌프, 가정용 배터리를 태양광 잉여 전력으로 충전하도록 만들어졌으며 Fronius, SMA, Sungrow, Victron을 포함해 수백 종의 기기와 작동합니다(모델은 [docs.evcc.io](https://docs.evcc.io)에서 확인). 소프트웨어는 무료이지만 많은 상용 전기차 충전기는 스폰서 토큰(연 €50 또는 평생 €150, [EVCC 후원 페이지](https://docs
- **Solar Assistant** — 상용(독점 라이선스): 30 kW 미만 인버터는 1회 €59로 평생 업데이트와 30일 무료 체험이 포함되며, 30 kW 이상은 €120가 추가됩니다([solar-assistant.io](https://solar-assistant.io/shop/products/software), 유로 표기). SD 카드 이미지로 Raspberry Pi 또는 Orange Pi 3 LTS에서 실행하며, 2026년 12월 1일 릴리스부터는 64비트 Linux PC, 서버, NAS, 가상 머신에 Docker로도 설치할
- **Victron Venus OS / Cerbo GX** — 부분 오픈소스: Victron은 일부를 GitHub에 공개하고 나머지는 비공개로 둡니다. Raspberry Pi 4용 최신 릴리스 v3.86(2026년 12월 2일). Cerbo GX, Ekrano GX 같은 GX 기기로 판매되며 Raspberry Pi용 무료 다운로드로도 제공되지만, Raspberry Pi 이미지는 커뮤니티 프로젝트이며, Victron은 이에 관해 자사 서비스 부서에 문의하지 말 것을 요청합니다([Venus OS 위키](https://github.com/
- **Grafana + Telegraf + InfluxDB** — 오픈소스 모니터링·분석 스택: Grafana 13.4.0(2026년 12월 8일, AGPL-3.0), Telegraf 1.41.0(2026년 12월 14일, MIT), InfluxDB 3.12.3(2026년 11월 23일). Telegraf는 MQTT 구독, HTTP 수집 등 입력 플러그인으로 데이터를 모으고, InfluxDB는 시계열을 저장하며, Grafana는 이를 시각화합니다. **자동화나 제어 기능은 없고 분석과 대시보드 전용입니다.** *예시*: Telegra
- **ESPHome(단독)** — 오픈소스(Python 코드는 MIT, C++ 런타임은 GPLv3), ESP32와 ESP8266 마이크로컨트롤러용 펌웨어. 최신 릴리스 2026.12.1(2026년 12월 16일). ESPHome은 모니터링 플랫폼이 아니라 브리지입니다. 저렴한 ESP32 보드에 RS-485 트랜시버로 Modbus RTU 통신을 하는 펌웨어를 올려, 값을 MQTT 메시지나 Home Assistant 네이티브 API 기기로 제공합니다. *예시*: 인버터에 Modbus RS-485 포트만 있는 경우, RS-485 트랜시버 
- 모든 "로컬 실행" 항목은 예 — 이것이 이 목록의 모든 플랫폼의 공통 전제입니다. 기기 데이터를 읽는 데는 제조사 클라우드가 필요하지 않습니다. 다만 설치와 업데이트에는 인터넷이 필요하고, Solar Assistant는 라이선스 활성화에 한 번 인터넷이 필요하며, 선택 사항인 원격 접속이나 클라우드 기능은 외부 서버를 거칩니다. 차이점은 데이터가 도착한 후 각 플랫폼이 그것으로 무엇을 하느냐입니다.
- **이 가이드의 플랫폼은 관세의 직접적인 영향을 받지 않는 소프트웨어입니다.** 연결되는 하드웨어는 다릅니다. EU는 2026년 5월 1일부터 고위험으로 분류된 공급업체의 인버터를 쓰는 프로젝트에 대한 EU 자금 지원을 제한하고 있으며, 이는 공공 자금 프로젝트에 해당하고 개인 구매에는 적용되지 않으며, 이 가이드에 언급된 어떤 브랜드에 대해서도 말하는 바가 없습니다([pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-in
- 아닙니다. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS, Solar Assistant 모두 대부분의 발코니 태양광 하드웨어가 노출하는 동일한 로컬 프로토콜(Modbus, MQTT)을 통해 연결됩니다. Home Assistant는 큰 커뮤니티를 갖추고 1,600개 이상의 통합을 게시하고 있어 일반적인 기본 선택지이지만, 유일한 실행 가능한 옵션은 아닙니다.
- 어댑터 레지스트리에는 Fronius 2.2.0(2026년 3월 7일), SMA Energy Meter 1.4.0(2026년 9월 11일), Modbus 9.7.0(2026년 12월 6일), Hoymiles 인버터용 OpenDTU 4.1.1(2026년 11월 5일)이 있습니다. Growatt 어댑터는 개별적으로 확인하지 않았습니다. 제어에 의존하기 전에 각 어댑터 저장소에서 마지막 릴리스 날짜와 열린 이슈를 확인하세요.
- 전기차 잉여 전력 충전에는 부하 관리 기능이 있는 오픈소스 openWB가 있습니다(GPL-3.0. README에 따르면 상업적 사용에는 openWB의 서면 동의가 필요하며, openWB는 자체 충전기도 판매합니다). 범용 플랫폼 중에서는 Home Assistant, openHAB, ioBroker 모두 자동화, 규칙, 스크립트로 잉여 전력 충전 로직을 만들 수 있지만, 그 로직은 직접 작성하고 유지해야 합니다. EVCC 자체는 무료 소프트웨어이며, 많은 상용 충전기만 스폰서 토큰(연 €50 또는 평생 €150)이 필요합니다. 바꾸기
- 셋 모두 무료 오픈소스이며 로컬에서 실행됩니다. Home Assistant(Apache 2.0, Python), ioBroker(MIT, Node.js), openHAB(EPL 2.0, Java)입니다. Home Assistant는 1,600개 이상의 통합을 게시하고 있고, ioBroker는 큰 독일어 커뮤니티와 어댑터 방식을 갖추며, openHAB은 엄격한 규칙 프레임워크로, 많은 사용자가 학습 곡선이 가파르다고 느낍니다. 셋 다 Modbus와 MQTT로 연결하므로 선택은 기기 범위가 아니라 생태계와 노력에 달려 있습니다.
- Solar Assistant의 무료 대안이 있나요?
- 있습니다. Home Assistant, openHAB, ioBroker, Node-RED는 무료이지만 인버터 연결은 직접 설정해야 합니다. Sunalyzer는 MIT 라이선스의 무료 모니터링 도구로, Docker에서 실행되며 README에 따르면 완전히 오프라인으로 작동합니다. Fronius Symo/Gen24와 단상 Sunsynk/Deye 하이브리드 인버터만 지원합니다(최신 릴리스 0.33.0, 2026년 6월 2일. 저장소는 2026년 10월 5일에 업데이트).
- Solar Assistant와 Victron Venus OS 중 어느 것이 맞나요?
- Venus OS는 Victron 장비를 중심으로 구성한 시스템에 맞습니다. Cerbo GX 같은 GX 기기에서 실행되고, Raspberry Pi용 커뮤니티 이미지가 있으며, Victron 하드웨어를 기본적으로 제어합니다. Solar Assistant는 Raspberry Pi, Orange Pi 또는 Docker 호스트용 유료 제품(1회 €59)으로 많은 인버터 브랜드를 지원하지만 설정 변경은 지원 모델에서만 됩니다. 선택하기 전에 각 호환 목록에서 사용 중인 인버터를 확인하세요.
- [Home Assistant installation](https://www.home-assistant.io/installation/) — 권장 하드웨어: Home Assistant Green, Raspberry Pi 4 또는 5, x86-64
- [Home Assistant: Home Assistant Yellow 생산 종료](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — Yellow는 생산 종료, 소프트웨어 지원은 계속
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — 릴리스 2026.12.2(2026년 12월 10일), Apache 2.0 라이선스
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — 안정 릴리스 5.2.5(2026년 11월 18일), EPL 2.0 라이선스
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP와 시리얼, 읽기 및 쓰기
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — 릴리스 8.0.2(2026년 12월 16일), MIT 라이선스
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — Modbus, MQTT, Fronius, SMA, OpenDTU 어댑터의 릴리스 날짜
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — 릴리스 v26.11.11(2026년 11월 11일), GPL-2.0 라이선스
- [Node-RED releases](https://github.com/node-red/node-red/releases) — 릴리스 5.0.12(2026년 12월 18일), Apache 2.0 라이선스
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — 릴리스 0.321.1(2026년 12월 18일), MIT 라이선스
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — 많은 상용 충전기에 스폰서 토큰 필요, 연 €50 또는 평생 €150
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — 1회 €59, 평생 업데이트, 30일 체험
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — Home Assistant 또는 MQTT로 설정 쓰기, 모델에 따라 다름
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — 안정 릴리스 2026년 12월 1일, 베타 2026년 12월 11일
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — 릴리스 v3.86(2026년 12월 2일)
- [Grafana releases](https://github.com/grafana/grafana/releases) — 릴리스 13.4.0(2026년 12월 8일), AGPL-3.0 라이선스
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — 릴리스 1.41.0(2026년 12월 14일), MIT 라이선스
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — 릴리스 3.12.3(2026년 11월 23일)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — Python 코드는 MIT, C++ 런타임은 GPLv3, 릴리스 2026.12.1(2026년 12월 16일)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — 2026년 5월 1일부터의 자금 지원 제한, 수입 금지 아님
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — 선택 추가 기능, 1년 €14. 핵심 업데이트는 무료
- [인터넷 없이 Solar Assistant 사용](https://solar-assistant.io/help/getting-started/start-device-none) — 활성화에 한 번 인터넷 필요
- [Raspberry Pi용 Venus OS](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — 커뮤니티 프로젝트, 설치 안내
- [openWB 소프트웨어](https://github.com/openWB/core) — 버전 2.4.0(2026년 12월 2일), GPL-3.0. 상업적 사용에 관한 README
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — 릴리스 0.33.0(2026년 6월 2일), MIT 라이선스. 지원 인버터
- [EU, 태양광 인버터 겨냥 — pv magazine(영어)](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — DiversifyEU 제안, 2026년 12월 9일
- [Home Assistant 공식 사이트](https://www.home-assistant.io/) — 통합 수, 2026년 12월 18일
- O Home Assistant lista mais de 1.600 integrações em home-assistant.io (consultado em 18 de dezembro de 2026) e tem uma grande comunidade, o que o torna um padrão comum para automação geral. O EVCC é a opção dedicada se o seu objetivo é carregar o carro elétrico com o excedente solar. O ioBroker é a 
- Home Assistant: mais de 1.600 integrações listadas no próprio site, grande comunidade, controle ativo e automação — padrão comum
- O Home Assistant lista mais de 1.600 integrações em home-assistant.io (consultado em 18 de dezembro de 2026) e tem uma grande comunidade — um padrão comum para quem quer automação geral mais monitoramento solar.
- **Home Assistant** — Código aberto (Apache 2.0), voltado ao uso local, baseado em Python. Versão mais recente 2026.12.2 (10 dez. 2026). Roda no Home Assistant Green, num Raspberry Pi 4 ou 5, num computador x86-64 ou numa VM; o Home Assistant Yellow não é mais fabricado. Integrações nativas como SMA 
- **openHAB** — Código aberto (EPL 2.0), voltado ao uso local, baseado em Java. Versão estável mais recente 5.2.5 (18 nov. 2026). O binding oficial de Modbus lê e grava por Modbus TCP e serial (RTU), e um binding HTTP cobre dispositivos REST. Os Things podem ser configurados na interface web ou em arq
- **ioBroker** — Código aberto (MIT), voltado ao uso local, baseado em Node.js. js-controller 8.0.2 (16 dez. 2026). Tem uma grande comunidade em alemão. Adaptadores: Modbus 9.7.0 (6 dez. 2026), MQTT 9.5.2 (15 dez. 2026), SMA Energy Meter 1.4.0 (11 set. 2026), Fronius 2.2.0 (7 mar. 2026) e OpenDTU 4.1.
- **Node-RED** — Código aberto (Apache 2.0), voltado ao uso local, editor visual de fluxos baseado em Node.js. Versão mais recente 5.0.12 (18 dez. 2026). Os nós MQTT e HTTP já vêm incluídos; Modbus TCP/RTU vem do pacote comunitário node-red-contrib-modbus (5.62.1, 25 out. 2026). Costuma ser um complem
- **EVCC** — Código aberto (MIT), voltado ao uso local, documentação em alemão e inglês. Versão mais recente 0.321.1 (18 dez. 2026). Feito para carregar com excedente fotovoltaico veículos elétricos, bombas de calor e baterias residenciais; funciona com centenas de dispositivos, incluindo Fronius, SMA
- **Solar Assistant** — Comercial (licença proprietária): €59 em pagamento único com atualizações vitalícias e 30 dias de teste gratuito para inversores abaixo de 30 kW; a partir de 30 kW são €120 a mais ([solar-assistant.io](https://solar-assistant.io/shop/products/software)). Roda a partir de uma im
- **Victron Venus OS / Cerbo GX** — Parcialmente de código aberto: a Victron publica algumas partes no GitHub e mantém outras fechadas. Versão mais recente para Raspberry Pi 4 v3.86 (2 dez. 2026). Vendido em dispositivos GX como o Cerbo GX e o Ekrano GX e oferecido como download gratuito para Raspberr
- **Grafana + Telegraf + InfluxDB** — Pilha de código aberto para monitoramento e análise: Grafana 13.4.0 (8 dez. 2026, AGPL-3.0), Telegraf 1.41.0 (14 dez. 2026, MIT) e InfluxDB 3.12.3 (23 nov. 2026). O Telegraf coleta dados por assinatura MQTT, consulta HTTP ou outros plugins de entrada; o InfluxDB g
- **ESPHome (independente)** — Código aberto (MIT para o código Python, GPLv3 para o runtime C++), firmware para microcontroladores ESP32 e ESP8266. Versão mais recente 2026.12.1 (16 dez. 2026). O ESPHome não é uma plataforma de monitoramento, e sim uma ponte: você grava numa placa ESP32 barata um fir
- €59 único; complemento Pro opcional
- Todas as entradas "Executa localmente" são Sim — essa é a premissa compartilhada de todas as plataformas desta lista. Ler o seu equipamento não depende da nuvem de um fabricante. Ainda assim, é preciso internet para instalação e atualizações, o Solar Assistant precisa dela uma vez para ativar a lice
- **As plataformas deste guia são software, sem exposição direta a tarifas comerciais.** O hardware a que se conectam é outra história. Desde 1.º de maio de 2026, a UE restringe o financiamento europeu de projetos que usam inversores de fornecedores classificados como de alto risco; isso vale para pro
- Não. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS e Solar Assistant se conectam pelos mesmos protocolos locais (Modbus, MQTT) que a maioria dos equipamentos de solar de varanda expõe. Home Assistant tem uma grande comunidade e lista mais de 1.600 integrações, tornando-o um padrão comum, mas n
- O registro de adaptadores lista Fronius 2.2.0 (7 mar. 2026), SMA Energy Meter 1.4.0 (11 set. 2026), Modbus 9.7.0 (6 dez. 2026) e OpenDTU 4.1.1 (5 nov. 2026) para inversores Hoymiles. Não verificamos individualmente os adaptadores da Growatt. Confira a data do último lançamento e as issues abertas em
- Para carregar o carro com excedente, o openWB é uma opção de código aberto com gestão de carga (GPL-3.0; o README diz que o uso comercial exige o consentimento por escrito da openWB; a openWB também vende carregadores próprios). Entre as plataformas gerais, Home Assistant, openHAB e ioBroker podem m
- Os três são gratuitos, de código aberto e rodam localmente: Home Assistant (Apache 2.0, Python), ioBroker (MIT, Node.js) e openHAB (EPL 2.0, Java). O Home Assistant lista mais de 1.600 integrações, o ioBroker uma grande comunidade em alemão e um modelo de adaptadores, e o openHAB um framework de reg
- Existe uma alternativa gratuita ao Solar Assistant?
- Sim. Home Assistant, openHAB, ioBroker e Node-RED são gratuitos, mas é você quem configura a conexão com o inversor. O Sunalyzer é uma ferramenta de monitoramento gratuita com licença MIT que roda em Docker e, segundo o README, funciona totalmente offline. Ele suporta apenas Fronius Symo/Gen24 e inv
- Solar Assistant ou Victron Venus OS: qual serve?
- O Venus OS serve a sistemas construídos em torno de equipamentos Victron: roda em dispositivos GX como o Cerbo GX, tem uma imagem comunitária para Raspberry Pi e controla o hardware Victron de forma nativa. O Solar Assistant é um produto pago (€59 em pagamento único) para Raspberry Pi, Orange Pi ou 
- [Home Assistant installation](https://www.home-assistant.io/installation/) — Hardware recomendado; Home Assistant Green, Raspberry Pi 4 ou 5, x86-64
- [Home Assistant: fim de produção do Home Assistant Yellow](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/) — O Yellow não é mais fabricado; o suporte de software continua
- [Home Assistant releases](https://github.com/home-assistant/core/releases) — Versão 2026.12.2 (10 dez. 2026), licença Apache 2.0
- [openHAB releases](https://github.com/openhab/openhab-distro/releases) — Versão estável 5.2.5 (18 nov. 2026), licença EPL 2.0
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/) — Modbus TCP e serial, leitura e escrita
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases) — Versão 8.0.2 (16 dez. 2026), licença MIT
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius) — Datas de lançamento dos adaptadores Modbus, MQTT, Fronius, SMA e OpenDTU
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases) — Versão v26.11.11 (11 nov. 2026), licença GPL-2.0
- [Node-RED releases](https://github.com/node-red/node-red/releases) — Versão 5.0.12 (18 dez. 2026), licença Apache 2.0
- [EVCC releases](https://github.com/evcc-io/evcc/releases) — Versão 0.321.1 (18 dez. 2026), licença MIT
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship) — Token de patrocinador para muitos carregadores comerciais; €50 por ano ou €150 vitalício
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software) — €59 pagamento único, atualizações vitalícias, teste de 30 dias
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings) — Configurações gravadas pelo Home Assistant ou MQTT; depende do modelo
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog) — Versão estável de 1 dez. 2026, beta de 11 dez. 2026
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/) — Versão v3.86 (2 dez. 2026)
- [Grafana releases](https://github.com/grafana/grafana/releases) — Versão 13.4.0 (8 dez. 2026), licença AGPL-3.0
- [Telegraf releases](https://github.com/influxdata/telegraf/releases) — Versão 1.41.0 (14 dez. 2026), licença MIT
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases) — Versão 3.12.3 (23 nov. 2026)
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE) — MIT para o código Python, GPLv3 para o runtime C++; versão 2026.12.1 (16 dez. 2026)
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/) — Restrição de financiamento a partir de 1.º de maio de 2026; não é proibição de importação
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro) — Complemento opcional, €14 por um ano; atualizações principais continuam gratuitas
- [Solar Assistant sem internet](https://solar-assistant.io/help/getting-started/start-device-none) — Internet necessária uma vez para a ativação
- [Venus OS no Raspberry Pi](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image) — Projeto da comunidade; guia de instalação
- [Software openWB](https://github.com/openWB/core) — Versão 2.4.0 (2 dez. 2026), GPL-3.0; README sobre uso comercial
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer) — Versão 0.33.0 (2 jun. 2026), licença MIT; inversores compatíveis
- [UE mira os inversores solares — pv magazine (em inglês)](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/) — Proposta DiversifyEU, 9 dez. 2026
- [Site do Home Assistant](https://www.home-assistant.io/) — Número de integrações, 18 dez. 2026
- Home Assistant在home-assistant.io上列出1600多个集成（2026年12月18日核实），社区也很大，因此是通用自动化的常见默认选择。若目标是用光伏余电给电动车充电，EVCC是专用选择。ioBroker是DACH地区用户的有力替代。若只想以最少配置做监控，Solar Assistant（商业软件，一次性€59）或Grafana/InfluxDB组合（开源）更简单。
- Home Assistant：官网列出1600多个集成、社区大、支持主动控制与自动化——常见的默认选择
- Home Assistant 在 home-assistant.io 上列出 1600 多个集成（2026年12月18日核实），社区也很大——适合希望将通用自动化与太阳能监控结合的用户，是常见的默认选择。
- **Home Assistant** — 开源（Apache 2.0），本地优先，基于Python。最新版本2026.12.2（2026年12月10日）。可运行在Home Assistant Green、Raspberry Pi 4或5、x86-64设备或虚拟机上；Home Assistant Yellow已停产。SMA、Fronius等核心集成会在本地网络中轮询逆变器，同时支持Modbus、MQTT和REST；具体型号请查看集成列表。*示例*：带本地API的Zendure SolarFlow型号会发布电量和功率流，社区HACS集成读取这些数据，当光伏输出超过400 W时，自动化启动洗碗机。*
- **openHAB** — 开源（EPL 2.0），本地优先，基于Java。最新稳定版5.2.5（2026年11月18日）。官方Modbus绑定可通过Modbus TCP和串口（RTU）读写，HTTP绑定可覆盖REST设备。Things可在网页界面或文本文件中配置；许多用户认为学习曲线比Home Assistant或ioBroker更陡。*示例*：每10秒轮询Fronius逆变器的本地Solar API，并触发规则，把缓冲加热器的运行时段移到正午发电高峰。*适合*：想要严格自动化框架的高级用户和集成商，或已在使用openHAB的用户。
- **ioBroker** — 开源（MIT），本地优先，基于Node.js。js-controller 8.0.2（2026年12月16日）。拥有庞大的德语社区。适配器：Modbus 9.7.0（2026年12月6日）、MQTT 9.5.2（2026年12月15日）、SMA Energy Meter 1.4.0（2026年9月11日）、Fronius 2.2.0（2026年3月7日）和OpenDTU 4.1.1（2026年11月5日，通过[OpenDTU](https://github.com/tbnobody/OpenDTU)设备读取Hoymiles逆变器，OpenDTU本身为v26.11.
- **Node-RED** — 开源（Apache 2.0），本地优先，基于Node.js的可视化流程编辑器。最新版本5.0.12（2026年12月18日）。MQTT和HTTP节点内置；Modbus TCP/RTU来自社区软件包node-red-contrib-modbus（5.62.1，2026年10月25日）。通常作为Home Assistant或ioBroker的数据转换或自动化搭档，而不是独立平台。*示例*：通过MQTT获取Hoymiles微型逆变器数据，计算15分钟平均值，并写入InfluxDB供Grafana使用。*适合*：偏好可视化流程编程，或需要在两个系统间做自定义数据转换的用户
- **EVCC** — 开源（MIT），本地优先，文档提供德语和英语。最新版本0.321.1（2026年12月18日）。专为用光伏余电给电动车、热泵和家用电池充电而设计；支持数百种设备，包括Fronius、SMA、Sungrow和Victron（具体型号请在[docs.evcc.io](https://docs.evcc.io)核对）。软件免费，但许多商用电动车充电桩需要赞助令牌（每年€50或终身€150，依据[EVCC赞助页面](https://docs.evcc.io/en/sponsorship)）。可通过MQTT向Home Assistant或ioBroker发布数据。*示例*：Fron
- **Solar Assistant** — 商业软件（专有许可证）：30 kW以下逆变器一次性€59，含终身更新和30天免费试用；30 kW及以上需额外€120（[solar-assistant.io](https://solar-assistant.io/shop/products/software)，欧元标价）。通过SD卡镜像在Raspberry Pi或Orange Pi 3 LTS上运行；自2026年12月1日的版本起，也可用Docker安装在64位Linux电脑、服务器、NAS或虚拟机上。最新稳定版为2026年12月1日（测试版2026年12月11日）。支持众多逆变器品牌（请在支持的逆
- **Victron Venus OS / Cerbo GX** — 部分开源：Victron在GitHub上公开了一部分，其余不公开。Raspberry Pi 4的最新版本为v3.86（2026年12月2日）。随Cerbo GX、Ekrano GX等GX设备销售，也提供Raspberry Pi免费下载，但它在Raspberry Pi上是社区项目，Victron要求用户不要就此联系其服务部门（[Venus OS wiki](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image)）。带有本地MQTT代
- **Grafana + Telegraf + InfluxDB** — 开源监控与分析组合：Grafana 13.4.0（2026年12月8日，AGPL-3.0）、Telegraf 1.41.0（2026年12月14日，MIT）和InfluxDB 3.12.3（2026年11月23日）。Telegraf通过MQTT订阅、HTTP抓取或其他输入插件采集数据；InfluxDB存储时间序列；Grafana负责可视化。**没有自动化或控制功能，仅用于分析和仪表板。** *示例*：Telegraf订阅Solar Assistant的MQTT主题，把发电量和电池电量写入InfluxDB，Grafana显示
- **ESPHome（独立使用）** — 开源（Python代码为MIT，C++运行时为GPLv3），适用于ESP32和ESP8266微控制器的固件。最新版本2026.12.1（2026年12月16日）。ESPHome不是监控平台，而是桥接器：把固件烧录到廉价的ESP32开发板上，通过RS-485收发器使用Modbus RTU通信，并以MQTT消息或Home Assistant原生API设备的形式提供数值。*示例*：逆变器只有Modbus RS-485接口。带RS-485收发模块的ESP32，烧录ESPHome的modbus_controller组件后读取寄存器，并发布到家庭MQTT代理，Hom
- 所有"本地运行"条目均为"是"——这是本列表中所有平台的共同前提。读取设备数据不依赖厂商云。不过安装和更新仍需联网，Solar Assistant需要联网一次以激活许可证，可选的远程访问或云功能会经过外部服务器。区别在于每个平台在数据到达后对其的处理方式。
- **本指南中的平台是软件，不直接受关税影响。** 它们所连接的硬件则不同。自2026年5月1日起，欧盟限制对使用被列为高风险供应商逆变器的项目提供欧盟资金；这针对公共资助的项目，不涉及个人购买，也不涉及本指南提到的任何品牌（[pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/)）。欧盟委员会还于2026年12月9日公布了DiversifyEU一揽子方案提案，可能将高风险逆变器供应
- 不是。openHAB、ioBroker、EVCC、Node-RED、Victron Venus OS 和 Solar Assistant 均可通过大多数阳台光伏硬件暴露的相同本地协议（Modbus、MQTT）进行连接。Home Assistant 社区庞大，列出 1600 多个集成，因此是常见的默认选择，但并非唯一可行选项。
- 适配器注册表列有Fronius 2.2.0（2026年3月7日）、SMA Energy Meter 1.4.0（2026年9月11日）、Modbus 9.7.0（2026年12月6日），以及用于Hoymiles逆变器的OpenDTU 4.1.1（2026年11月5日）。我们没有逐个核实Growatt适配器。用于控制之前，请在各适配器的仓库中核对最后发布日期和未解决的问题。
- 电动车余电充电方面，openWB是带负载管理的开源方案（GPL-3.0；其README称商业使用需经openWB书面同意；openWB也销售自己的充电桩）。在通用平台中，Home Assistant、openHAB和ioBroker都可以用自动化、规则或脚本搭建余电充电逻辑，但这套逻辑需要您自己编写和维护。EVCC本身是免费软件；只有许多商用充电桩需要赞助令牌（每年€50或终身€150）。更换之前，请在EVCC设备列表中核对您的充电桩。
- 三者都免费、开源并在本地运行：Home Assistant（Apache 2.0，Python）、ioBroker（MIT，Node.js）和openHAB（EPL 2.0，Java）。Home Assistant列出1600多个集成，ioBroker有庞大的德语社区和适配器模式，openHAB是严格的规则框架，许多用户认为学习曲线更陡。三者都通过Modbus和MQTT连接，因此选择取决于生态和投入，而不是能连接多少设备。
- 有。Home Assistant、openHAB、ioBroker和Node-RED都免费，但需要自行配置与逆变器的连接。Sunalyzer是采用MIT许可证的免费监控工具，在Docker中运行，据其README所述可完全离线工作。它只支持Fronius Symo/Gen24和单相Sunsynk/Deye混合逆变器（最新版本0.33.0，2026年6月2日；代码仓库于2026年10月5日有更新）。
- Solar Assistant和Victron Venus OS哪个更适合？
- Venus OS适合以Victron设备为核心的系统：它运行在Cerbo GX等GX设备上，有面向Raspberry Pi的社区镜像，可原生控制Victron硬件。Solar Assistant是付费产品（一次性€59），运行于Raspberry Pi、Orange Pi或Docker主机，支持众多逆变器品牌，但只能在受支持的型号上修改设置。选择前请在各自的兼容列表中核对您的逆变器。
- [Home Assistant installation](https://www.home-assistant.io/installation/)：推荐硬件：Home Assistant Green、Raspberry Pi 4或5、x86-64
- [Home Assistant：Home Assistant Yellow停产](https://www.home-assistant.io/blog/2025/10/15/yellow-end-of-life/)：Yellow已停产，软件支持继续
- [Home Assistant releases](https://github.com/home-assistant/core/releases)：版本2026.12.2（2026年12月10日），Apache 2.0许可证
- [openHAB releases](https://github.com/openhab/openhab-distro/releases)：稳定版5.2.5（2026年11月18日），EPL 2.0许可证
- [openHAB Modbus binding](https://www.openhab.org/addons/bindings/modbus/)：Modbus TCP和串口，读写
- [ioBroker js-controller releases](https://github.com/ioBroker/ioBroker.js-controller/releases)：版本8.0.2（2026年12月16日），MIT许可证
- [ioBroker adapters on npm](https://www.npmjs.com/package/iobroker.fronius)：Modbus、MQTT、Fronius、SMA和OpenDTU适配器的发布日期
- [OpenDTU releases](https://github.com/tbnobody/OpenDTU/releases)：版本v26.11.11（2026年11月11日），GPL-2.0许可证
- [Node-RED releases](https://github.com/node-red/node-red/releases)：版本5.0.12（2026年12月18日），Apache 2.0许可证
- [EVCC releases](https://github.com/evcc-io/evcc/releases)：版本0.321.1（2026年12月18日），MIT许可证
- [EVCC sponsorship](https://docs.evcc.io/en/sponsorship)：许多商用充电桩需要赞助令牌；每年€50或终身€150
- [Solar Assistant software licence](https://solar-assistant.io/shop/products/software)：一次性€59，终身更新，30天试用
- [Solar Assistant settings control](https://solar-assistant.io/help/home-assistant/adjusting-solar-settings)：通过Home Assistant或MQTT写入设置；取决于型号
- [Solar Assistant changelog](https://solar-assistant.io/help/updates/changelog)：稳定版2026年12月1日，测试版2026年12月11日
- [Venus OS Raspberry Pi 4 images](https://updates.victronenergy.com/feeds/venus/release/images/raspberrypi4/)：版本v3.86（2026年12月2日）
- [Grafana releases](https://github.com/grafana/grafana/releases)：版本13.4.0（2026年12月8日），AGPL-3.0许可证
- [Telegraf releases](https://github.com/influxdata/telegraf/releases)：版本1.41.0（2026年12月14日），MIT许可证
- [InfluxDB releases](https://github.com/influxdata/influxdb/releases)：版本3.12.3（2026年11月23日）
- [ESPHome licence](https://github.com/esphome/esphome/blob/dev/LICENSE)：Python代码为MIT，C++运行时为GPLv3；版本2026.12.1（2026年12月16日）
- [EU funding ban on high-risk inverters — pv magazine](https://www.pv-magazine.com/2026/05/04/eu-funding-ban-on-high-risk-inverters-including-chinese-suppliers-extends-to-bess/)：自2026年5月1日起的资金限制；并非进口禁令
- [SolarAssistant Pro](https://solar-assistant.io/shop/products/software_pro)：可选附加项，一年€14；核心更新仍免费
- [无网络使用Solar Assistant](https://solar-assistant.io/help/getting-started/start-device-none)：激活时需要联网一次
- [Raspberry Pi版Venus OS](https://github.com/victronenergy/venus/wiki/raspberrypi-install-venus-image)：社区项目；安装指南
- [openWB软件](https://github.com/openWB/core)：版本2.4.0（2026年12月2日），GPL-3.0；README中的商业使用说明
- [Sunalyzer](https://github.com/BorisBrock/Sunalyzer)：版本0.33.0（2026年6月2日），MIT许可证；支持的逆变器
- [欧盟将矛头指向光伏逆变器（pv magazine，英文）](https://www.pv-magazine.com/2026/12/10/eu-targets-solar-inverters-in-push-to-cut-high-risk-dependencies/)：DiversifyEU提案，2026年12月9日
- [Home Assistant官网](https://www.home-assistant.io/)：集成数量，2026年12月18日

## Removed or replaced lines, justified (2026-12-18)

- "Home Assistant lists 1,500+ integrations on home-assistant.io (checked 3 Nov 2026) and has a large community, ": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant: 1,500+ integrations listed on its own site, large community, active control + automation — a c": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant lists 1,500+ integrations on home-assistant.io (checked 3 Nov 2026) and has a large community —": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — Open source (Apache 2.0), local-first, Python-based. Latest release 2026.10.4 (24 Oct 202": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — Open source (EPL 2.0), local-first, Java-based. Latest stable release 5.2.3 (10 Oct 2026). The o": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — Open source (MIT), local-first, Node.js-based. js-controller 7.2.5 (5 Oct 2026). It has a large": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — Open source (Apache 2.0), local-first, Node.js-based visual flow editor. Latest release 5.0.9 (": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — Open source (MIT), local-first, documentation in German and English. Latest release 0.318.2 (1 Nov ": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — Commercial (proprietary licence): €59 one-time with lifetime updates and a 30-day free t": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — Partly open source: Victron publishes some parts on GitHub and keeps others ": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — Open-source monitoring and analytics stack: Grafana 13.3.0 (27 Oct 2026, A": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome (standalone)** — Open source (MIT for the Python code, GPLv3 for the C++ runtime), firmware for ESP3": Outdated release version/date updated to the 18 Dec 2026 primary source
- "€59 one-time (30-day trial)
": Outdated cost cell: optional Pro add-on added
- "All "Runs locally" entries are Yes — that is the shared premise of every platform in this list. No external se": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**The platforms in this guide are software with no direct exposure to trade tariffs.** The hardware they conne": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "No. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS, and Solar Assistant all connect to the same local pro": Outdated figure and check date: home-assistant.io now states 1600+
- "The adapter registry lists Fronius 2.2.0 (7 Mar 2026), SMA Energy Meter 1.4.0 (11 Sep 2026), Modbus 9.2.2 (23 ": Outdated adapter versions/dates
- "The free alternatives are general platforms: Home Assistant, openHAB and ioBroker can all build surplus-chargi": Wrong fact: "free alternatives are general platforms" omitted openWB
- "All three are free, open source and run locally: Home Assistant (Apache 2.0, Python), ioBroker (MIT, Node.js) ": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Release 2026.10.4 (24 Oct 2026), Apache 2.0 licence
": Outdated source description (release version/date)
- "Stable release 5.2.3 (10 Oct 2026), EPL 2.0 licence
": Outdated source description (release version/date)
- "Release 7.2.5 (5 Oct 2026), MIT licence
": Outdated source description (release version/date)
- "Release v26.9.28 (28 Sep 2026), GPL-2.0 licence
": Outdated source description (release version/date)
- "Release 5.0.9 (21 Oct 2026), Apache 2.0 licence
": Outdated source description (release version/date)
- "Release 0.318.2 (1 Nov 2026), MIT licence
": Outdated source description (release version/date)
- "Stable release 25 Aug 2026, beta 27 Oct 2026
": Outdated source description (release version/date)
- "Release v3.85 (22 Oct 2026)
": Outdated source description (release version/date)
- "Release 13.3.0 (27 Oct 2026), AGPL-3.0 licence
": Outdated source description (release version/date)
- "Release 1.40.3 (2 Nov 2026), MIT licence
": Outdated source description (release version/date)
- "Release 3.12.2 (2 Nov 2026)
": Outdated source description (release version/date)
- "MIT for Python code, GPLv3 for the C++ runtime; release 2026.10.1 (27 Oct 2026)
": Outdated source description (release version/date)
- "Home Assistant listet auf home-assistant.io mehr als 1.500 Integrationen (geprüft am 3. November 2026) und hat": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant: über 1.500 Integrationen auf der eigenen Website gelistet, große Community, aktive Steuerung u": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant listet auf home-assistant.io mehr als 1.500 Integrationen (geprüft am 3. November 2026) und hat": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — Open Source (Apache 2.0), lokal ausgelegt, Python-basiert. Aktuelle Version 2026.10.4 (24": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — Open Source (EPL 2.0), lokal ausgelegt, Java-basiert. Aktuelle stabile Version 5.2.3 (10.10.2026": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — Open Source (MIT), lokal ausgelegt, Node.js-basiert. js-controller 7.2.5 (5.10.2026). Es hat ei": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — Open Source (Apache 2.0), lokal ausgelegt, Node.js-basierter visueller Flow-Editor. Aktuelle Ve": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — Open Source (MIT), lokal ausgelegt, Dokumentation auf Deutsch und Englisch. Aktuelle Version 0.318.": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — Kommerziell (proprietäre Lizenz): einmalig 59 € mit lebenslangen Updates und 30 Tagen ko": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — Teilweise Open Source: Victron veröffentlicht einige Teile auf GitHub und hä": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — Open-Source-Stack für Monitoring und Analyse: Grafana 13.3.0 (27.10.2026, ": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome (eigenständig)** — Open Source (MIT für den Python-Code, GPLv3 für die C++-Laufzeit), Firmware für E": Outdated release version/date updated to the 18 Dec 2026 primary source
- "59 € einmalig (30 Tage testen)
": Outdated cost cell: optional Pro add-on added
- "Alle „Lokal"-Einträge sind Ja — das ist die gemeinsame Grundlage aller Plattformen in dieser Liste. Kein exter": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**Die Plattformen in diesem Leitfaden sind Software ohne direkte Zollexposition.** Die Hardware, mit der sie s": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "Nein. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS und Solar Assistant verbinden sich alle über dieselb": Outdated figure and check date: home-assistant.io now states 1600+
- "Die Adapter-Registry listet Fronius 2.2.0 (7.3.2026), SMA Energy Meter 1.4.0 (11.9.2026), Modbus 9.2.2 (23.10.": Outdated adapter versions/dates
- "Die kostenlosen Alternativen sind allgemeine Plattformen: Home Assistant, openHAB und ioBroker können Überschu": Wrong fact: "free alternatives are general platforms" omitted openWB
- "Alle drei sind kostenlos, Open Source und laufen lokal: Home Assistant (Apache 2.0, Python), ioBroker (MIT, No": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Version 2026.10.4 (24.10.2026), Apache-2.0-Lizenz
": Outdated source description (release version/date)
- "Stabile Version 5.2.3 (10.10.2026), EPL-2.0-Lizenz
": Outdated source description (release version/date)
- "Version 7.2.5 (5.10.2026), MIT-Lizenz
": Outdated source description (release version/date)
- "Version v26.9.28 (28.9.2026), GPL-2.0-Lizenz
": Outdated source description (release version/date)
- "Version 5.0.9 (21.10.2026), Apache-2.0-Lizenz
": Outdated source description (release version/date)
- "Version 0.318.2 (1.11.2026), MIT-Lizenz
": Outdated source description (release version/date)
- "Stabile Version vom 25.8.2026, Beta 27.10.2026
": Outdated source description (release version/date)
- "Version v3.85 (22.10.2026)
": Outdated source description (release version/date)
- "Version 13.3.0 (27.10.2026), AGPL-3.0-Lizenz
": Outdated source description (release version/date)
- "Version 1.40.3 (2.11.2026), MIT-Lizenz
": Outdated source description (release version/date)
- "Version 3.12.2 (2.11.2026)
": Outdated source description (release version/date)
- "MIT für Python-Code, GPLv3 für die C++-Laufzeit; Version 2026.10.1 (27.10.2026)
": Outdated source description (release version/date)
- "تعرض Home Assistant على موقعها home-assistant.io أكثر من 1500 تكامل (تم التحقق في 3 نوفمبر 2026) ولها مجتمع كب": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant: أكثر من 1500 تكامل مدرجة على موقعها، مجتمع كبير، تحكم نشط وأتمتة — خيار افتراضي شائع
": Outdated figure and check date: home-assistant.io now states 1600+
- "تعرض Home Assistant على موقعها home-assistant.io أكثر من 1500 تكامل (تم التحقق في 3 نوفمبر 2026) ولها مجتمع كب": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — مفتوحة المصدر (Apache 2.0)، محلية أولاً، مبنية على Python. أحدث إصدار 2026.10.4 (24 أكتوب": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — مفتوحة المصدر (EPL 2.0)، محلية أولاً، مبنية على Java. أحدث إصدار مستقر 5.2.3 (10 أكتوبر 2026). ي": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — مفتوحة المصدر (MIT)، محلية أولاً، مبنية على Node.js. js-controller 7.2.5 (5 أكتوبر 2026). لها م": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — مفتوحة المصدر (Apache 2.0)، محلية أولاً، محرر تدفقات مرئي مبني على Node.js. أحدث إصدار 5.0.9 (2": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — مفتوحة المصدر (MIT)، محلية أولاً، وثائقها بالألمانية والإنجليزية. أحدث إصدار 0.318.2 (1 نوفمبر 2026": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — تجاري (ترخيص مملوك): دفعة واحدة 59 يورو مع تحديثات مدى الحياة وتجربة مجانية 30 يوماً للع": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — مفتوح جزئياً: تنشر Victron بعض الأجزاء على GitHub وتبقي أخرى مغلقة. أحدث إصد": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — حزمة مفتوحة المصدر للمراقبة والتحليل: Grafana 13.3.0 (27 أكتوبر 2026، AGPL": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome (مستقل)** — مفتوح المصدر (MIT لشيفرة Python وGPLv3 لوقت التشغيل بـ C++)، برنامج ثابت لمتحكمات ESP32 ": Outdated release version/date updated to the 18 Dec 2026 primary source
- "59 يورو مرة (تجربة 30 يوماً)
": Outdated cost cell: optional Pro add-on added
- "جميع إدخالات "يعمل محلياً" هي نعم — هذا هو الأساس المشترك لكل منصة في هذه القائمة. لا يتطلب أيٌّ منها خادماً خ": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**المنصات في هذا الدليل برمجيات لا تتأثر مباشرة بالرسوم الجمركية.** أما العتاد الذي تتصل به فمسألة أخرى. ويقيّ": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "لا. openHAB وioBroker وEVCC وNode-RED وVictron Venus OS وSolar Assistant تتصل جميعها بنفس البروتوكولات المحلية": Outdated figure and check date: home-assistant.io now states 1600+
- "يسرد سجل المحوّلات Fronius 2.2.0 (7 مارس 2026) وSMA Energy Meter 1.4.0 (11 سبتمبر 2026) وModbus 9.2.2 (23 أكتو": Outdated adapter versions/dates
- "البدائل المجانية منصات عامة: يمكن لـ Home Assistant وopenHAB وioBroker بناء منطق الشحن بالفائض عبر الأتمتة أو ": Wrong fact: "free alternatives are general platforms" omitted openWB
- "الثلاثة مجانية ومفتوحة المصدر وتعمل محلياً: Home Assistant (Apache 2.0، Python) وioBroker (MIT، Node.js) وopen": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "الإصدار 2026.10.4 (24 أكتوبر 2026)، ترخيص Apache 2.0
": Outdated source description (release version/date)
- "الإصدار المستقر 5.2.3 (10 أكتوبر 2026)، ترخيص EPL 2.0
": Outdated source description (release version/date)
- "الإصدار 7.2.5 (5 أكتوبر 2026)، ترخيص MIT
": Outdated source description (release version/date)
- "الإصدار v26.9.28 (28 سبتمبر 2026)، ترخيص GPL-2.0
": Outdated source description (release version/date)
- "الإصدار 5.0.9 (21 أكتوبر 2026)، ترخيص Apache 2.0
": Outdated source description (release version/date)
- "الإصدار 0.318.2 (1 نوفمبر 2026)، ترخيص MIT
": Outdated source description (release version/date)
- "إصدار مستقر بتاريخ 25 أغسطس 2026، تجريبي في 27 أكتوبر 2026
": Outdated source description (release version/date)
- "الإصدار v3.85 (22 أكتوبر 2026)
": Outdated source description (release version/date)
- "الإصدار 13.3.0 (27 أكتوبر 2026)، ترخيص AGPL-3.0
": Outdated source description (release version/date)
- "الإصدار 1.40.3 (2 نوفمبر 2026)، ترخيص MIT
": Outdated source description (release version/date)
- "الإصدار 3.12.2 (2 نوفمبر 2026)
": Outdated source description (release version/date)
- "MIT لشيفرة Python وGPLv3 لوقت التشغيل بـ C++؛ الإصدار 2026.10.1 (27 أكتوبر 2026)
": Outdated source description (release version/date)
- "Home Assistant lista más de 1.500 integraciones en home-assistant.io (consultado el 3 de noviembre de 2026) y ": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant: más de 1.500 integraciones listadas en su propio sitio, comunidad grande, control activo + aut": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant lista más de 1.500 integraciones en home-assistant.io (consultado el 3 de noviembre de 2026) y ": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — Código abierto (Apache 2.0), pensado para uso local, basado en Python. Última versión 202": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — Código abierto (EPL 2.0), pensado para uso local, basado en Java. Última versión estable 5.2.3 (": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — Código abierto (MIT), pensado para uso local, basado en Node.js. js-controller 7.2.5 (5 oct 202": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — Código abierto (Apache 2.0), pensado para uso local, editor visual de flujos basado en Node.js.": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — Código abierto (MIT), pensado para uso local, documentación en alemán e inglés. Última versión 0.31": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — Comercial (licencia propietaria): 59 € de pago único con actualizaciones de por vida y 3": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — En parte de código abierto: Victron publica algunas partes en GitHub y manti": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — Pila de código abierto para monitoreo y análisis: Grafana 13.3.0 (27 oct 2": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome (independiente)** — Código abierto (MIT para el código Python, GPLv3 para el runtime C++), firmware ": Outdated release version/date updated to the 18 Dec 2026 primary source
- "59 € único (prueba 30 días)
": Outdated cost cell: optional Pro add-on added
- "Todos los registros "Funciona localmente" son Sí — esa es la premisa compartida de todas las plataformas de es": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**Las plataformas de esta guía son software sin exposición directa a aranceles.** El hardware al que se conect": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "No. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS y Solar Assistant se conectan todos mediante los mismo": Outdated figure and check date: home-assistant.io now states 1600+
- "El registro de adaptadores lista Fronius 2.2.0 (7 mar 2026), SMA Energy Meter 1.4.0 (11 sep 2026), Modbus 9.2.": Outdated adapter versions/dates
- "Las alternativas gratuitas son plataformas generales: Home Assistant, openHAB e ioBroker pueden construir lógi": Wrong fact: "free alternatives are general platforms" omitted openWB
- "Los tres son gratuitos, de código abierto y funcionan en local: Home Assistant (Apache 2.0, Python), ioBroker ": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Versión 2026.10.4 (24 oct 2026), licencia Apache 2.0
": Outdated source description (release version/date)
- "Versión estable 5.2.3 (10 oct 2026), licencia EPL 2.0
": Outdated source description (release version/date)
- "Versión 7.2.5 (5 oct 2026), licencia MIT
": Outdated source description (release version/date)
- "Versión v26.9.28 (28 sep 2026), licencia GPL-2.0
": Outdated source description (release version/date)
- "Versión 5.0.9 (21 oct 2026), licencia Apache 2.0
": Outdated source description (release version/date)
- "Versión 0.318.2 (1 nov 2026), licencia MIT
": Outdated source description (release version/date)
- "Versión estable del 25 ago 2026, beta del 27 oct 2026
": Outdated source description (release version/date)
- "Versión v3.85 (22 oct 2026)
": Outdated source description (release version/date)
- "Versión 13.3.0 (27 oct 2026), licencia AGPL-3.0
": Outdated source description (release version/date)
- "Versión 1.40.3 (2 nov 2026), licencia MIT
": Outdated source description (release version/date)
- "Versión 3.12.2 (2 nov 2026)
": Outdated source description (release version/date)
- "MIT para el código Python, GPLv3 para el runtime C++; versión 2026.10.1 (27 oct 2026)
": Outdated source description (release version/date)
- "Home Assistant liste plus de 1 500 intégrations sur home-assistant.io (consulté le 3 novembre 2026) et dispose": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant : plus de 1 500 intégrations listées sur son propre site, grande communauté, contrôle actif et ": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant liste plus de 1 500 intégrations sur home-assistant.io (consulté le 3 novembre 2026) et dispose": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — Open source (Apache 2.0), conçu pour le local, basé sur Python. Dernière version 2026.10.": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — Open source (EPL 2.0), conçu pour le local, basé sur Java. Dernière version stable 5.2.3 (10 oct": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — Open source (MIT), conçu pour le local, basé sur Node.js. js-controller 7.2.5 (5 oct. 2026). Il": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — Open source (Apache 2.0), conçu pour le local, éditeur de flux visuel basé sur Node.js. Dernièr": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — Open source (MIT), conçu pour le local, documentation en allemand et en anglais. Dernière version 0": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — Commercial (licence propriétaire) : 59 € en une fois avec mises à jour à vie et 30 jours": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — En partie open source : Victron publie certaines parties sur GitHub et garde": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — Pile open source de suivi et d\'analyse : Grafana 13.3.0 (27 oct. 2026, AG": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome (autonome)** — Open source (MIT pour le code Python, GPLv3 pour le runtime C++), firmware pour micro": Outdated release version/date updated to the 18 Dec 2026 primary source
- "59 € une fois (essai 30 j)
": Outdated cost cell: optional Pro add-on added
- "Toutes les entrées "Fonctionne localement" sont Oui — c\'est la prémisse partagée par toutes les plateformes d": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**Les plateformes de ce guide sont des logiciels sans exposition directe aux droits de douane.** Le matériel a": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "Non. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS et Solar Assistant se connectent tous via les mêmes p": Outdated figure and check date: home-assistant.io now states 1600+
- "Le registre d\'adaptateurs liste Fronius 2.2.0 (7 mars 2026), SMA Energy Meter 1.4.0 (11 sept. 2026), Modbus 9": Outdated adapter versions/dates
- "Les alternatives gratuites sont des plateformes générales : Home Assistant, openHAB et ioBroker peuvent constr": Wrong fact: "free alternatives are general platforms" omitted openWB
- "Les trois sont gratuits, open source et fonctionnent en local : Home Assistant (Apache 2.0, Python), ioBroker ": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Version 2026.10.4 (24 oct. 2026), licence Apache 2.0
": Outdated source description (release version/date)
- "Version stable 5.2.3 (10 oct. 2026), licence EPL 2.0
": Outdated source description (release version/date)
- "Version 7.2.5 (5 oct. 2026), licence MIT
": Outdated source description (release version/date)
- "Version v26.9.28 (28 sept. 2026), licence GPL-2.0
": Outdated source description (release version/date)
- "Version 5.0.9 (21 oct. 2026), licence Apache 2.0
": Outdated source description (release version/date)
- "Version 0.318.2 (1 nov. 2026), licence MIT
": Outdated source description (release version/date)
- "Version stable du 25 août 2026, bêta du 27 oct. 2026
": Outdated source description (release version/date)
- "Version v3.85 (22 oct. 2026)
": Outdated source description (release version/date)
- "Version 13.3.0 (27 oct. 2026), licence AGPL-3.0
": Outdated source description (release version/date)
- "Version 1.40.3 (2 nov. 2026), licence MIT
": Outdated source description (release version/date)
- "Version 3.12.2 (2 nov. 2026)
": Outdated source description (release version/date)
- "MIT pour le code Python, GPLv3 pour le runtime C++ ; version 2026.10.1 (27 oct. 2026)
": Outdated source description (release version/date)
- "Home Assistantは公式サイトhome-assistant.ioで1,500以上のインテグレーションを掲載し（2026年11月3日確認）、コミュニティも大きいため、汎用的な自動化の定番になっています。余剰電力で": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant：公式サイトに1,500以上のインテグレーション掲載、大きなコミュニティ、能動的制御と自動化 — 定番の選択肢
": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistantはhome-assistant.ioで1,500以上のインテグレーションを掲載し（2026年11月3日確認）、コミュニティも大きい — 汎用自動化と太陽光モニタリングを求める人の定番の選択肢で": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — オープンソース（Apache 2.0）、ローカル重視、Pythonベース。最新リリースは2026.10.4（2026年10月24日）。Home Assistant Green、R": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — オープンソース（EPL 2.0）、ローカル重視、Javaベース。最新の安定版は5.2.3（2026年10月10日）。公式Modbusバインディングは、Modbus TCPとシリアル（RTU）で": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — オープンソース（MIT）、ローカル重視、Node.jsベース。js-controller 7.2.5（2026年10月5日）。ドイツ語圏の大きなコミュニティがあります。アダプター：Modbu": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — オープンソース（Apache 2.0）、ローカル重視、Node.jsベースのビジュアルフローエディター。最新リリースは5.0.9（2026年10月21日）。MQTTとHTTPのノードは標準搭": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — オープンソース（MIT）、ローカル重視、ドキュメントはドイツ語と英語。最新リリースは0.318.2（2026年11月1日）。EV、ヒートポンプ、家庭用蓄電池をPV余剰で充電するための仕組みで、Fro": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — 商用（独自ライセンス）：30kW未満のインバーターは買い切り€59、永久アップデート付き、30日間無料トライアルあり。30kW以上は€120追加です（[solar-assist": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — 一部がオープンソース：Victronは一部をGitHubで公開し、それ以外は非公開です。Raspberry Pi 4向けの最新リリースはv3.85（20": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — オープンソースのモニタリング・分析スタック：Grafana 13.3.0（2026年10月27日、AGPL-3.0）、Telegraf 1.40.3": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome（単体）** — オープンソース（PythonコードはMIT、C++ランタイムはGPLv3）、ESP32・ESP8266マイコン向けファームウェア。最新リリースは2026.10.1（2026年10月27": Outdated release version/date updated to the 18 Dec 2026 primary source
- "「ローカル動作」の欄はすべて「はい」です — これはリスト内すべてのプラットフォームの共通前提です。いずれも外部サーバーは不要です。違いはデータが届いた後で各プラットフォームが何をするかにあります。
": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**本ガイドのプラットフォームはソフトウェアであり、関税の直接の影響を受けません。** 接続先のハードウェアについては別の話です。EUは2026年5月1日から、高リスクと分類された供給元のインバーターを使うプロジェクトへ": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "いいえ。openHAB、ioBroker、EVCC、Node-RED、Victron Venus OS、Solar Assistant はいずれも、ほとんどのバルコニー太陽光ハードウェアが公開している同じローカルプロトコ": Outdated figure and check date: home-assistant.io now states 1600+
- "アダプターレジストリには、Fronius 2.2.0（2026年3月7日）、SMA Energy Meter 1.4.0（2026年9月11日）、Modbus 9.2.2（2026年10月23日）、Hoymilesインバ": Outdated adapter versions/dates
- "無料の代替は汎用プラットフォームです。Home Assistant、openHAB、ioBrokerは、オートメーション、ルール、スクリプトで余剰充電のロジックを組めますが、そのロジックは自分で書いて保守する必要がありま": Wrong fact: "free alternatives are general platforms" omitted openWB
- "3つとも無料のオープンソースで、ローカルで動作します。Home Assistant（Apache 2.0、Python）、ioBroker（MIT、Node.js）、openHAB（EPL 2.0、Java）です。Hom": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "リリース2026.10.4（2026年10月24日）、Apache 2.0ライセンス
": Outdated source description (release version/date)
- "安定版5.2.3（2026年10月10日）、EPL 2.0ライセンス
": Outdated source description (release version/date)
- "リリース7.2.5（2026年10月5日）、MITライセンス
": Outdated source description (release version/date)
- "リリースv26.9.28（2026年9月28日）、GPL-2.0ライセンス
": Outdated source description (release version/date)
- "リリース5.0.9（2026年10月21日）、Apache 2.0ライセンス
": Outdated source description (release version/date)
- "リリース0.318.2（2026年11月1日）、MITライセンス
": Outdated source description (release version/date)
- "安定版2026年8月25日、ベータ版2026年10月27日
": Outdated source description (release version/date)
- "リリース13.3.0（2026年10月27日）、AGPL-3.0ライセンス
": Outdated source description (release version/date)
- "リリース1.40.3（2026年11月2日）、MITライセンス
": Outdated source description (release version/date)
- "PythonコードはMIT、C++ランタイムはGPLv3。リリース2026.10.1（2026年10月27日）
": Outdated source description (release version/date)
- "Home Assistant는 home-assistant.io에 1,500개 이상의 통합을 게시하고 있고(2026년 11월 3일 확인) 커뮤니티도 커서 범용 자동화의 일반적인 기본 선택지입니다. 태양": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant: 공식 사이트에 1,500개 이상의 통합 게시, 큰 커뮤니티, 능동적 제어 및 자동화 — 일반적인 기본 선택지
": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant는 home-assistant.io에 1,500개 이상의 통합을 게시하고 있으며(2026년 11월 3일 확인) 커뮤니티도 큽니다 — 범용 자동화와 태양광 모니터링을 원하는 ": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — 오픈소스(Apache 2.0), 로컬 우선, Python 기반. 최신 릴리스 2026.10.4(2026년 10월 24일). Home Assistant Green": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — 오픈소스(EPL 2.0), 로컬 우선, Java 기반. 최신 안정 릴리스 5.2.3(2026년 10월 10일). 공식 Modbus 바인딩은 Modbus TCP와 시리얼(RT": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — 오픈소스(MIT), 로컬 우선, Node.js 기반. js-controller 7.2.5(2026년 10월 5일). 독일어권 커뮤니티가 큽니다. 어댑터: Modbus 9.": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — 오픈소스(Apache 2.0), 로컬 우선, Node.js 기반 시각적 플로우 편집기. 최신 릴리스 5.0.9(2026년 10월 21일). MQTT와 HTTP 노드는 내장": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — 오픈소스(MIT), 로컬 우선, 문서는 독일어와 영어 제공. 최신 릴리스 0.318.2(2026년 11월 1일). 전기차, 히트펌프, 가정용 배터리를 태양광 잉여 전력으로 충전하": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — 상용(독점 라이선스): 30 kW 미만 인버터는 1회 €59로 평생 업데이트와 30일 무료 체험이 포함되며, 30 kW 이상은 €120가 추가됩니다([sola": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — 부분 오픈소스: Victron은 일부를 GitHub에 공개하고 나머지는 비공개로 둡니다. Raspberry Pi 4용 최신 릴리스 v3.": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — 오픈소스 모니터링·분석 스택: Grafana 13.3.0(2026년 10월 27일, AGPL-3.0), Telegraf 1.40.3(": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome(단독)** — 오픈소스(Python 코드는 MIT, C++ 런타임은 GPLv3), ESP32와 ESP8266 마이크로컨트롤러용 펌웨어. 최신 릴리스 2026.10.1(2026년 1": Outdated release version/date updated to the 18 Dec 2026 primary source
- "모든 "로컬 실행" 항목은 예 — 이것이 이 목록의 모든 플랫폼의 공통 전제입니다. 외부 서버는 어떤 플랫폼도 필요하지 않습니다. 차이점은 데이터가 도착한 후 각 플랫폼이 그것으로 무엇을 하느냐입니": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**이 가이드의 플랫폼은 관세의 직접적인 영향을 받지 않는 소프트웨어입니다.** 연결되는 하드웨어는 다릅니다. EU는 2026년 5월 1일부터 고위험으로 분류된 공급업체의 인버터를 쓰는 프로젝트에 ": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "아닙니다. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS, Solar Assistant 모두 대부분의 발코니 태양광 하드웨어가 노출하는 동일한 로컬 프": Outdated figure and check date: home-assistant.io now states 1600+
- "어댑터 레지스트리에는 Fronius 2.2.0(2026년 3월 7일), SMA Energy Meter 1.4.0(2026년 9월 11일), Modbus 9.2.2(2026년 10월 23일), Hoy": Outdated adapter versions/dates
- "무료 대안은 범용 플랫폼입니다. Home Assistant, openHAB, ioBroker 모두 자동화, 규칙, 스크립트로 잉여 전력 충전 로직을 만들 수 있지만, 그 로직은 직접 작성하고 유지해": Wrong fact: "free alternatives are general platforms" omitted openWB
- "셋 모두 무료 오픈소스이며 로컬에서 실행됩니다. Home Assistant(Apache 2.0, Python), ioBroker(MIT, Node.js), openHAB(EPL 2.0, Java)입": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "릴리스 2026.10.4(2026년 10월 24일), Apache 2.0 라이선스
": Outdated source description (release version/date)
- "안정 릴리스 5.2.3(2026년 10월 10일), EPL 2.0 라이선스
": Outdated source description (release version/date)
- "릴리스 7.2.5(2026년 10월 5일), MIT 라이선스
": Outdated source description (release version/date)
- "릴리스 v26.9.28(2026년 9월 28일), GPL-2.0 라이선스
": Outdated source description (release version/date)
- "릴리스 5.0.9(2026년 10월 21일), Apache 2.0 라이선스
": Outdated source description (release version/date)
- "릴리스 0.318.2(2026년 11월 1일), MIT 라이선스
": Outdated source description (release version/date)
- "안정 릴리스 2026년 8월 25일, 베타 2026년 10월 27일
": Outdated source description (release version/date)
- "릴리스 13.3.0(2026년 10월 27일), AGPL-3.0 라이선스
": Outdated source description (release version/date)
- "릴리스 1.40.3(2026년 11월 2일), MIT 라이선스
": Outdated source description (release version/date)
- "Python 코드는 MIT, C++ 런타임은 GPLv3, 릴리스 2026.10.1(2026년 10월 27일)
": Outdated source description (release version/date)
- "O Home Assistant lista mais de 1.500 integrações em home-assistant.io (consultado em 3 de novembro de 2026) e ": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant: mais de 1.500 integrações listadas no próprio site, grande comunidade, controle ativo e automa": Outdated figure and check date: home-assistant.io now states 1600+
- "O Home Assistant lista mais de 1.500 integrações em home-assistant.io (consultado em 3 de novembro de 2026) e ": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — Código aberto (Apache 2.0), voltado ao uso local, baseado em Python. Versão mais recente ": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — Código aberto (EPL 2.0), voltado ao uso local, baseado em Java. Versão estável mais recente 5.2.": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — Código aberto (MIT), voltado ao uso local, baseado em Node.js. js-controller 7.2.5 (5 out. 2026": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — Código aberto (Apache 2.0), voltado ao uso local, editor visual de fluxos baseado em Node.js. V": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — Código aberto (MIT), voltado ao uso local, documentação em alemão e inglês. Versão mais recente 0.3": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — Comercial (licença proprietária): €59 em pagamento único com atualizações vitalícias e 3": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — Parcialmente de código aberto: a Victron publica algumas partes no GitHub e ": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — Pilha de código aberto para monitoramento e análise: Grafana 13.3.0 (27 ou": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome (independente)** — Código aberto (MIT para o código Python, GPLv3 para o runtime C++), firmware para": Outdated release version/date updated to the 18 Dec 2026 primary source
- "€59 único (teste de 30 dias)
": Outdated cost cell: optional Pro add-on added
- "Todas as entradas "Executa localmente" são Sim — essa é a premissa compartilhada de todas as plataformas desta": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**As plataformas deste guia são software, sem exposição direta a tarifas comerciais.** O hardware a que se con": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "Não. openHAB, ioBroker, EVCC, Node-RED, Victron Venus OS e Solar Assistant se conectam pelos mesmos protocolos": Outdated figure and check date: home-assistant.io now states 1600+
- "O registro de adaptadores lista Fronius 2.2.0 (7 mar. 2026), SMA Energy Meter 1.4.0 (11 set. 2026), Modbus 9.2": Outdated adapter versions/dates
- "As alternativas gratuitas são plataformas gerais: Home Assistant, openHAB e ioBroker podem montar a lógica de ": Wrong fact: "free alternatives are general platforms" omitted openWB
- "Os três são gratuitos, de código aberto e rodam localmente: Home Assistant (Apache 2.0, Python), ioBroker (MIT": Outdated figure and check date: home-assistant.io now states 1600+
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Versão 2026.10.4 (24 out. 2026), licença Apache 2.0
": Outdated source description (release version/date)
- "Versão estável 5.2.3 (10 out. 2026), licença EPL 2.0
": Outdated source description (release version/date)
- "Versão 7.2.5 (5 out. 2026), licença MIT
": Outdated source description (release version/date)
- "Versão v26.9.28 (28 set. 2026), licença GPL-2.0
": Outdated source description (release version/date)
- "Versão 5.0.9 (21 out. 2026), licença Apache 2.0
": Outdated source description (release version/date)
- "Versão 0.318.2 (1 nov. 2026), licença MIT
": Outdated source description (release version/date)
- "Versão estável de 25 ago. 2026, beta de 27 out. 2026
": Outdated source description (release version/date)
- "Versão v3.85 (22 out. 2026)
": Outdated source description (release version/date)
- "Versão 13.3.0 (27 out. 2026), licença AGPL-3.0
": Outdated source description (release version/date)
- "Versão 1.40.3 (2 nov. 2026), licença MIT
": Outdated source description (release version/date)
- "Versão 3.12.2 (2 nov. 2026)
": Outdated source description (release version/date)
- "MIT para o código Python, GPLv3 para o runtime C++; versão 2026.10.1 (27 out. 2026)
": Outdated source description (release version/date)
- "Home Assistant在home-assistant.io上列出1500多个集成（2026年11月3日核实），社区也很大，因此是通用自动化的常见默认选择。若目标是用光伏余电给电动车充电，EVCC是专用选择。ioBr": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant：官网列出1500多个集成、社区大、支持主动控制与自动化——常见的默认选择
": Outdated figure and check date: home-assistant.io now states 1600+
- "Home Assistant 在 home-assistant.io 上列出 1500 多个集成（2026年11月3日核实），社区也很大——适合希望将通用自动化与太阳能监控结合的用户，是常见的默认选择。
": Outdated figure and check date: home-assistant.io now states 1600+
- "**Home Assistant** — 开源（Apache 2.0），本地优先，基于Python。最新版本2026.10.4（2026年10月24日）。可运行在Home Assistant Green、Raspberr": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**openHAB** — 开源（EPL 2.0），本地优先，基于Java。最新稳定版5.2.3（2026年10月10日）。官方Modbus绑定可通过Modbus TCP和串口（RTU）读写，HTTP绑定可覆盖REST设": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ioBroker** — 开源（MIT），本地优先，基于Node.js。js-controller 7.2.5（2026年10月5日）。拥有庞大的德语社区。适配器：Modbus 9.2.2（2026年10月23日）、": Wrong/outdated facts: new adapter and js-controller releases; OpenDTU adapter no longer stale, SMA now stale
- "**Node-RED** — 开源（Apache 2.0），本地优先，基于Node.js的可视化流程编辑器。最新版本5.0.9（2026年10月21日）。MQTT和HTTP节点内置；Modbus TCP/RTU来自社区软": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**EVCC** — 开源（MIT），本地优先，文档提供德语和英语。最新版本0.318.2（2026年11月1日）。专为用光伏余电给电动车、热泵和家用电池充电而设计；支持数百种设备，包括Fronius、SMA、Sungr": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**Solar Assistant** — 商业软件（专有许可证）：30 kW以下逆变器一次性€59，含终身更新和30天免费试用；30 kW及以上需额外€120（[solar-assistant.io](https://": Outdated: new stable/beta releases, Docker install and paid Pro add-on added
- "**Victron Venus OS / Cerbo GX** — 部分开源：Victron在GitHub上公开了一部分，其余不公开。Raspberry Pi 4的最新版本为v3.85（2026年10月22日）。随Cer": Outdated release; old warranty source URL no longer shows the statement, replaced by the venus wiki wording
- "**Grafana + Telegraf + InfluxDB** — 开源监控与分析组合：Grafana 13.3.0（2026年10月27日，AGPL-3.0）、Telegraf 1.40.3（2026年11月2日，": Outdated release version/date updated to the 18 Dec 2026 primary source
- "**ESPHome（独立使用）** — 开源（Python代码为MIT，C++运行时为GPLv3），适用于ESP32和ESP8266微控制器的固件。最新版本2026.10.1（2026年10月27日）。ESPHome不是": Outdated release version/date updated to the 18 Dec 2026 primary source
- "所有"本地运行"条目均为"是"——这是本列表中所有平台的共同前提。它们均不需要外部服务器。区别在于每个平台在数据到达后对其的处理方式。
": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "**本指南中的平台是软件，不直接受关税影响。** 它们所连接的硬件则不同。自2026年5月1日起，欧盟限制对使用被列为高风险供应商逆变器的项目提供欧盟资金；这针对公共资助的项目，不涉及个人购买，也不涉及本指南提到的任何品": Updated: DiversifyEU proposal of 9 Dec 2026 added, check date moved to 18 Dec 2026
- "不是。openHAB、ioBroker、EVCC、Node-RED、Victron Venus OS 和 Solar Assistant 均可通过大多数阳台光伏硬件暴露的相同本地协议（Modbus、MQTT）进行连接。H": Outdated figure and check date: home-assistant.io now states 1600+
- "适配器注册表列有Fronius 2.2.0（2026年3月7日）、SMA Energy Meter 1.4.0（2026年9月11日）、Modbus 9.2.2（2026年10月23日），以及用于Hoymiles逆变器的": Outdated adapter versions/dates
- "免费的替代方案是通用平台：Home Assistant、openHAB和ioBroker都可以用自动化、规则或脚本搭建余电充电逻辑，但这套逻辑需要您自己编写和维护。EVCC本身是免费软件；只有许多商用充电桩需要赞助令牌（": Wrong fact: "free alternatives are general platforms" omitted openWB
- "三者都免费、开源并在本地运行：Home Assistant（Apache 2.0，Python）、ioBroker（MIT，Node.js）和openHAB（EPL 2.0，Java）。Home Assistant列出1": Risk fix: absolute "no external server" claim was wrong (activation, install, updates, optional remote access)
- "https://support.nabucasa.com/hc/en-us/articles/25598677797021-Now-that-Home-Assistant-Yellow-is-no-longer-manu": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "Nabu Casa: Home Assistant Yellow end of life
": Source link replaced: support page refuses automated access; Home Assistant blog post on the Yellow end of production is the project's own statement
- "版本2026.10.4（2026年10月24日），Apache 2.0许可证
": Outdated source description (release version/date)
- "稳定版5.2.3（2026年10月10日），EPL 2.0许可证
": Outdated source description (release version/date)
- "版本7.2.5（2026年10月5日），MIT许可证
": Outdated source description (release version/date)
- "版本v26.9.28（2026年9月28日），GPL-2.0许可证
": Outdated source description (release version/date)
- "版本5.0.9（2026年10月21日），Apache 2.0许可证
": Outdated source description (release version/date)
- "版本0.318.2（2026年11月1日），MIT许可证
": Outdated source description (release version/date)
- "稳定版2026年8月25日，测试版2026年10月27日
": Outdated source description (release version/date)
- "版本13.3.0（2026年10月27日），AGPL-3.0许可证
": Outdated source description (release version/date)
- "版本1.40.3（2026年11月2日），MIT许可证
": Outdated source description (release version/date)
- "Python代码为MIT，C++运行时为GPLv3；版本2026.10.1（2026年10月27日）
": Outdated source description (release version/date)

## Addendum: final risk pass (2026-12-18), lines replaced after the list above

- Key-takeaway intro, recap, one-sentence, plain-terms, ioBroker-alternatives and three-way FAQ lines (all 9 locales): "platform choice does not change which devices you can reach" contradicted the page's own compatibility caveats. Rewritten to say ready-made device support differs.
- Key-takeaway intro (all 9): shortened so the first takeaway stays above the fold on mobile.
- Scenario "PV surplus EV charging" (all 9): "most" inverter and battery brands was unverified; now "many".
- Scenario "already running ioBroker" (all 9): "adapter ecosystem covers the same brands" was unverified; now tells the reader to check that an adapter covers their brand.
- DE EVCC-alternatives FAQ: "free alternative" wording removed for parity with EN.
- DE matrix column "Lokal (keine Cloud)" and its note (renamed "Läuft lokal"): "keine Cloud" was absolute; EN says "Runs locally".
- AR EVCC takeaway: "most commercial chargers" was stronger than EN "many".
- AR pitfall line: added the missing "for the hardware-interface decision" (parity).
- ZH scenario intro: removed "official", which EN does not say.
- DE ESPHome scenario: added the missing companion-guide sentence (parity). FR: typo (space before full stop).
