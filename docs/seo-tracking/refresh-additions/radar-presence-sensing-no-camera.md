
## 2026-12-18 (vs HEAD)
- Radar Presence Sensor: Detect People, No Camera (2026)
- mmWave radar sensors detect room occupancy and even micro-movements like breathing without capturing any image, making them a more privacy-respecting alternative to a camera for presence-based automation. The Aqara FP2 ($82.99 list price in Aqara\'s US store, checked 18 December 2026) is a ready-mad
- Radar presence sensors notice a person sitting still without a camera. Compare LD2410C, LD2450, Aqara FP2 and FP300 on price, power and placement.
- **A radar (mmWave) presence sensor notices an occupied room, even someone sitting still, without capturing an image. That beats a PIR motion sensor for still people and is more private than a camera. Ready-made: Aqara FP2. DIY: Hi-Link LD2410C with an ESP32.**
- Yes — mmWave radar presence sensors detect whether someone is in a room, including when they\'re sitting still, by sensing motion and micro-movement (like breathing) via radio waves, without capturing any image. This solves the main limitation of passive-infrared (PIR) motion sensors, which stop det
- Aqara FP2: $82.99 list price, ready-to-use, pairs with Home Assistant locally via HomeKit Controller
- Hi-Link LD2410/LD2410C/LD2450: roughly $10–20 as a DIY ESPHome build, native ESPHome component support
- Which Radar Module or Sensor to Choose
- Placement Decides How Reliable Radar Is
- Ready-to-use option: Aqara FP2 ($82.99 list price, wired, no hub required, pairs locally via HomeKit Controller). DIY option: Hi-Link LD2410/LD2410C/LD2450 (roughly $10–20 with an ESP32 board, native ESPHome support)
- Some radar sensors report distance and zone information in addition to a simple occupied/unoccupied state, letting automations react to where in a room someone is, not just whether the room is occupied — the Aqara FP2, for example, divides a monitored room into up to 30 zones and can track up to 5 p
- Which Radar Module or Sensor to Choose
- **For a first DIY sensor that has to notice someone sitting still, start with the LD2410C. Choose the LD2450 for positions of moving people, the Aqara FP2 for a finished zone sensor, and the FP300 where there is no socket.**
- Moving and still, distance
- Position of 3 moving targets
- The LD2410C manual covers moving, standing, sitting and lying people. Its specification table lists an adjustable range of 0.75–6 m, while its introduction says up to 5 m.
- The LD2450 is a motion target tracking module: it reports position and speed of up to three targets within 6 m. It is built around movement, so it is not the safer first choice for a person who stays completely still.
- Cheap does not mean low power: at 79 mA and 120 mA average on 5 V, both modules suit USB or mains adapters, and the manuals ask for a supply of more than 200 mA. For battery operation, look at a finished battery sensor such as the FP300.
- ESPHome has a built-in component for both: the LD2410 one exposes moving and still presence, distance and per-gate sensitivity; the LD2450 one exposes target positions and configurable zones.
- Placement Decides How Reliable Radar Is
- **Many false triggers come from things that move, reflect strongly or sit behind the sensor, so mounting and tuning matter as much as the module.**
- Hi-Link’s manuals name pets, swinging curtains, large plants facing an air outlet, air conditioners, fans and strong reflectors as sources of interference.
- For the LD2410C, the manual suggests ceiling mounting at 2.6–3 m or wall mounting at 1.5–2 m; for the LD2450, wall mounting at 1.5–2 m.
- The LD2410C can pick up movement behind the module; the manual suggests a metal shield there, and the cover in front must not contain metal.
- Set range and sensitivity for each room. ESPHome’s LD2410 background calibration needs firmware V2.44 or newer and nobody in the room.
- The LD2410C has Bluetooth with the default password HiLink: change it or turn Bluetooth off, so that people nearby cannot alter the settings.
- Do not point several 24 GHz radar modules at each other.
- Humid rooms: Aqara rates the FP2 sensor IPX5 but says its USB-A power adapter and the wall outlet must be waterproof. Do not open mains adapters or change fixed wiring, and follow local electrical rules. This is general information, not electrical advice; ask a qualified electrician if unsure.
- The Aqara FP2 connects over Wi-Fi (2.4GHz) plus Bluetooth, and pairs with Home Assistant through the local HomeKit Controller integration — no Aqara hub is required; Aqara notes that some newer features may require an Aqara subscription. Hi-Link LD2410/LD2410C/LD2450-based DIY builds run on an ESP32
- Battery-powered option: the Aqara FP300 combines PIR and 60 GHz mmWave radar, runs on two CR2450 cells (Aqara claims about 3 years on Zigbee, about 2 years on Thread) and lists at $49.99 in Aqara\'s US store (checked 18 December 2026), with a claimed range of up to 6 m. It pairs through a Zigbee coo
- Loitering and overstay alerts are timer logic on top of a presence sensor: in Home Assistant, trigger when the presence entity stays on longer than a set time, for example a bathroom occupied for 30 minutes. Commercial restroom products use the same pattern with adjustable timers, and market it as c
- In Aqara\'s US store, checked 18 December 2026, the FP2 lists at $82.99 and the battery-powered FP300 at $49.99; other sellers\' prices differ. A DIY build using a Hi-Link LD2410, LD2410C or LD2450 module with an ESP32 board costs roughly $10–20 in parts, an estimate. Check current listings before b
- Which radar sensor module should I use for presence detection?
- For a person who may sit completely still, start with the Hi-Link LD2410C, whose manual covers moving and stationary presence. Choose the LD2450 when you need the positions of up to three moving targets, and a finished sensor such as the Aqara FP2 or FP300 if you do not want to build one.
- Is there a cheap, low-power radar sensor for human detection?
- Cheap, yes: a DIY build with an LD2410-class module and an ESP32 board is roughly $10–20 in parts, an estimate that varies by seller. Low power, not really: the LD2410C manual lists 79 mA average at 5 V and the LD2450 manual 120 mA, so plan on USB or mains power. For battery use, a finished PIR plus
- [Aqara: FP2 Presence Sensor – product page](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – product page](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [Aqara US store: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [Aqara US store: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – manual v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – manual v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – component documentation](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – component documentation](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: HomeKit Device integration](https://www.home-assistant.io/integrations/homekit_controller/)
- Radar-Präsenzmelder ohne Kamera: Module & Preise (2026)
- mmWave-Radarsensoren erkennen Raumbelegung und sogar Mikrobewegungen wie Atmung, ohne dabei ein Bild aufzunehmen — das macht sie zu einer datenschutzfreundlicheren Alternative zu einer Kamera für präsenzbasierte Automatisierungen. Der Aqara FP2 (82,99 $ Listenpreis im US-Shop von Aqara, geprüft am 1
- Radar-Präsenzmelder erkennen auch still sitzende Personen ohne Kamera. LD2410C, LD2450, Aqara FP2 und FP300 nach Preis, Strom und Montage verglichen.
- **Ein Radar-(mmWave-)Präsenzmelder erkennt, dass ein Raum belegt ist, auch wenn jemand still sitzt, ohne ein Bild aufzunehmen. Er ist bei stillen Personen besser als ein PIR-Bewegungsmelder und datenschutzfreundlicher als eine Kamera. Fertig: Aqara FP2. Selbstbau: Hi-Link LD2410C mit ESP32.**
- Ja — mmWave-Radar-Präsenzsensoren erkennen, ob sich jemand in einem Raum befindet, auch wenn die Person still sitzt, indem sie Bewegung und Mikrobewegungen (wie Atmung) über Radiowellen erfassen, ohne dabei ein Bild aufzunehmen. Das löst die Hauptschwäche passiver Infrarot-(PIR-)Bewegungsmelder, die
- Aqara FP2: 82,99 $ Listenpreis, gebrauchsfertig, koppelt sich lokal über HomeKit Controller mit Home Assistant
- Hi-Link LD2410/LD2410C/LD2450: etwa 10–20 $ als DIY-ESPHome-Build, native ESPHome-Komponentenunterstützung
- Welches Radarmodul oder welchen Sensor wählen
- Die Montage entscheidet über die Zuverlässigkeit
- Gebrauchsfertige Option: Aqara FP2 (82,99 $ Listenpreis, kabelgebunden, ohne Hub, koppelt lokal über HomeKit Controller). DIY-Option: Hi-Link LD2410/LD2410C/LD2450 (etwa 10–20 $ mit einem ESP32-Board, native ESPHome-Unterstützung)
- Manche Radarsensoren melden zusätzlich zu einem einfachen Belegt/Unbelegt-Status auch Entfernungs- und Zoneninformationen, sodass Automatisierungen darauf reagieren können, wo genau sich jemand im Raum befindet, nicht nur ob der Raum belegt ist — der Aqara FP2 zum Beispiel unterteilt einen überwacht
- Welches Radarmodul oder welchen Sensor wählen
- **Für einen ersten Selbstbau, der eine still sitzende Person bemerken soll, beginnen Sie mit dem LD2410C. Wählen Sie den LD2450 für Positionen bewegter Personen, den Aqara FP2 als fertigen Zonensensor und den FP300, wo keine Steckdose ist.**
- Bewegt und still, Distanz
- Position von 3 bewegten Zielen
- Das Handbuch des LD2410C nennt bewegte, stehende, sitzende und liegende Personen. Die Spezifikationstabelle gibt einen einstellbaren Bereich von 0,75–6 m an, die Einleitung dagegen bis zu 5 m.
- Der LD2450 ist ein Modul zur Verfolgung bewegter Ziele: Er meldet Position und Geschwindigkeit von bis zu drei Zielen innerhalb von 6 m. Er ist auf Bewegung ausgelegt und daher nicht die sicherere erste Wahl für eine völlig regungslose Person.
- Günstig heißt nicht stromsparend: Mit durchschnittlich 79 mA und 120 mA bei 5 V passen beide Module zu USB- oder Netzteilbetrieb, und die Handbücher verlangen eine Versorgung von mehr als 200 mA. Für Batteriebetrieb eignet sich ein fertiger Batteriesensor wie der FP300.
- ESPHome hat für beide eine eingebaute Komponente: Die LD2410-Komponente liefert Bewegt- und Still-Präsenz, Distanz und Empfindlichkeit je Gate, die LD2450-Komponente Zielpositionen und konfigurierbare Zonen.
- Die Montage entscheidet über die Zuverlässigkeit
- **Viele Fehlauslösungen stammen von Dingen, die sich bewegen, stark reflektieren oder hinter dem Sensor liegen. Montage und Abstimmung zählen daher so viel wie das Modul.**
- Die Handbücher von Hi-Link nennen Haustiere, wehende Vorhänge, große Pflanzen vor einem Luftauslass, Klimaanlagen, Ventilatoren und starke Reflektoren als Störquellen.
- Für den LD2410C empfiehlt das Handbuch Deckenmontage in 2,6–3 m oder Wandmontage in 1,5–2 m Höhe, für den LD2450 Wandmontage in 1,5–2 m Höhe.
- Der LD2410C kann Bewegungen hinter dem Modul erfassen; das Handbuch rät dort zu einer Metallabschirmung, und die Abdeckung davor darf kein Metall enthalten.
- Stellen Sie Reichweite und Empfindlichkeit für jeden Raum ein. Die Hintergrundkalibrierung des LD2410 in ESPHome braucht Firmware V2.44 oder neuer und einen leeren Raum.
- Der LD2410C hat Bluetooth mit dem Standardpasswort HiLink: Ändern Sie es oder schalten Sie Bluetooth aus, damit Personen in der Nähe die Einstellungen nicht ändern können.
- Richten Sie nicht mehrere 24-GHz-Radarmodule aufeinander.
- Feuchträume: Aqara gibt für den FP2-Sensor IPX5 an, verlangt aber, dass USB-A-Netzteil und Steckdose wasserdicht sind. Öffnen Sie keine Netzteile, ändern Sie keine feste Verkabelung und beachten Sie die örtlichen Elektrovorschriften. Dies ist eine allgemeine Information, keine Elektroberatung; frage
- Der Aqara FP2 verbindet sich über Wi-Fi (2,4 GHz) plus Bluetooth und koppelt sich über die lokale HomeKit-Controller-Integration mit Home Assistant — ein Aqara-Hub ist nicht nötig; Aqara weist darauf hin, dass einige neuere Funktionen ein Aqara-Abonnement erfordern können. DIY-Builds auf Basis von H
- Batteriebetriebene Option: Der Aqara FP300 kombiniert PIR und 60-GHz-mmWave-Radar, läuft mit zwei CR2450-Zellen (laut Aqara etwa 3 Jahre mit Zigbee, etwa 2 Jahre mit Thread) und hat im US-Shop von Aqara einen Listenpreis von 49,99 $ (geprüft am 18. Dezember 2026); die angegebene Reichweite beträgt b
- Warnungen bei zu langer Verweildauer sind Timer-Logik auf einem Präsenzsensor: In Home Assistant löst die Automatisierung aus, wenn die Präsenz-Entität länger als eine festgelegte Zeit aktiv bleibt, etwa ein Badezimmer, das 30 Minuten belegt ist. Kommerzielle Toilettenprodukte nutzen dasselbe Muster
- Im US-Shop von Aqara, geprüft am 18. Dezember 2026, kostet der FP2 laut Liste 82,99 $ und der batteriebetriebene FP300 49,99 $; bei anderen Händlern weichen die Preise ab. Ein Selbstbau mit einem Hi-Link-Modul LD2410, LD2410C oder LD2450 und einem ESP32-Board kostet etwa 10–20 $ an Teilen, eine Schä
- Welches Radarsensor-Modul eignet sich zur Präsenzerkennung?
- Für eine Person, die völlig still sitzen kann, beginnen Sie mit dem Hi-Link LD2410C, dessen Handbuch bewegte und ruhende Präsenz abdeckt. Wählen Sie den LD2450, wenn Sie die Positionen von bis zu drei bewegten Zielen brauchen, und einen fertigen Sensor wie den Aqara FP2 oder FP300, wenn Sie nicht se
- Gibt es einen günstigen, stromsparenden Radarsensor zur Personenerkennung?
- Günstig ja: Ein Selbstbau mit einem Modul der LD2410-Klasse und einem ESP32-Board kostet etwa 10–20 $ an Teilen, eine Schätzung, die je nach Händler schwankt. Stromsparend eher nicht: Das LD2410C-Handbuch nennt durchschnittlich 79 mA bei 5 V und das LD2450-Handbuch 120 mA, planen Sie also USB- oder 
- [Aqara: FP2 Presence Sensor – Produktseite](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – Produktseite](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [US-Shop von Aqara: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [US-Shop von Aqara: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – Handbuch v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – Handbuch v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – Komponentendokumentation](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – Komponentendokumentation](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: Integration HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)
- Capteur de présence radar sans caméra : guide (2026)
- Les capteurs radar mmWave détectent l\'occupation d\'une pièce et même des micro-mouvements comme la respiration, sans capturer aucune image, ce qui en fait une alternative plus respectueuse de la vie privée qu\'une caméra pour les automatisations basées sur la présence. L\'Aqara FP2 (82,99 $ au pri
- Les capteurs de présence radar repèrent une personne immobile sans caméra. LD2410C, LD2450, Aqara FP2 et FP300 comparés : prix, alimentation, pose.
- **Un capteur de présence radar (mmWave) sait qu\'une pièce est occupée, même par une personne immobile, sans capturer d\'image. Il dépasse le PIR pour les personnes immobiles et préserve mieux la vie privée qu\'une caméra. Prêt à l\'emploi : Aqara FP2. En DIY : Hi-Link LD2410C avec ESP32.**
- Oui — les capteurs de présence radar mmWave détectent si quelqu\'un se trouve dans une pièce, y compris lorsqu\'il est assis immobile, en détectant le mouvement et les micro-mouvements (comme la respiration) via des ondes radio, sans capturer aucune image. Cela résout la principale limite des capteu
- Aqara FP2 : 82,99 $ au prix catalogue, prêt à l\'emploi, s\'associe localement à Home Assistant via HomeKit Controller
- Hi-Link LD2410/LD2410C/LD2450 : environ 10–20 $ en montage DIY ESPHome, prise en charge native des composants ESPHome
- Quel module ou capteur radar choisir
- L\'emplacement décide de la fiabilité
- Option prête à l\'emploi : Aqara FP2 (82,99 $ au prix catalogue, filaire, sans hub requis, s\'associe localement via HomeKit Controller). Option DIY : Hi-Link LD2410/LD2410C/LD2450 (environ 10–20 $ avec une carte ESP32, prise en charge native ESPHome)
- Certains capteurs radar rapportent des informations de distance et de zone en plus d\'un simple état occupé/inoccupé, permettant aux automatisations de réagir à l\'endroit précis où se trouve quelqu\'un dans une pièce, pas seulement si la pièce est occupée — l\'Aqara FP2, par exemple, divise une piè
- Quel module ou capteur radar choisir
- **Pour un premier montage DIY qui doit repérer une personne immobile, commencez par le LD2410C. Choisissez le LD2450 pour la position de personnes en mouvement, l\'Aqara FP2 pour un capteur à zones prêt à l\'emploi, et le FP300 sans prise à proximité.**
- Mouvement et immobile, distance
- Position de 3 cibles mobiles
- Jusqu\'à 30 zones, 5 personnes
- Le manuel du LD2410C couvre les personnes en mouvement, debout, assises et allongées. Son tableau de caractéristiques indique une plage réglable de 0,75–6 m, alors que son introduction annonce jusqu\'à 5 m.
- Le LD2450 est un module de suivi de cibles en mouvement : il donne la position et la vitesse de trois cibles au maximum dans un rayon de 6 m. Conçu autour du mouvement, il n\'est pas le premier choix le plus sûr pour une personne totalement immobile.
- Bon marché ne veut pas dire sobre : avec 79 mA et 120 mA en moyenne sous 5 V, les deux modules conviennent à une alimentation USB ou secteur, et les manuels demandent une source de plus de 200 mA. Sur piles, regardez un capteur fini comme le FP300.
- ESPHome possède un composant intégré pour chacun : celui du LD2410 expose la présence en mouvement et immobile, la distance et la sensibilité par porte ; celui du LD2450 les positions des cibles et des zones configurables.
- L\'emplacement décide de la fiabilité
- **Beaucoup de faux déclenchements viennent d\'éléments qui bougent, réfléchissent fortement ou se trouvent derrière le capteur : la pose et le réglage comptent autant que le module.**
- Les manuels Hi-Link citent les animaux, les rideaux qui bougent, les grandes plantes face à une bouche d\'air, les climatiseurs, les ventilateurs et les surfaces très réfléchissantes comme sources d\'interférences.
- Pour le LD2410C, le manuel suggère une pose au plafond à 2,6–3 m ou au mur à 1,5–2 m ; pour le LD2450, une pose au mur à 1,5–2 m.
- Le LD2410C peut capter des mouvements derrière le module ; le manuel suggère un blindage métallique à cet endroit, et le cache placé devant ne doit pas contenir de métal.
- Réglez la portée et la sensibilité pièce par pièce. La calibration du bruit de fond du LD2410 dans ESPHome exige le firmware V2.44 ou plus récent et une pièce vide.
- Le LD2410C dispose du Bluetooth avec le mot de passe par défaut HiLink : changez-le ou coupez le Bluetooth pour que des personnes à proximité ne puissent pas modifier les réglages.
- N\'orientez pas plusieurs modules radar 24 GHz les uns vers les autres.
- Pièces humides : Aqara classe le capteur FP2 IPX5 mais précise que l\'adaptateur USB-A et la prise murale doivent être étanches. N\'ouvrez pas les adaptateurs secteur, ne modifiez pas l\'installation fixe et respectez les règles électriques locales. Information générale, pas un conseil en électricit
- L\'Aqara FP2 se connecte en Wi-Fi (2,4 GHz) plus Bluetooth, et s\'associe à Home Assistant via l\'intégration locale HomeKit Controller — aucun hub Aqara n\'est requis ; Aqara précise que certaines fonctions récentes peuvent exiger un abonnement Aqara. Les montages DIY basés sur Hi-Link LD2410/LD241
- Option sur batterie : l\'Aqara FP300 associe PIR et radar mmWave 60 GHz, fonctionne avec deux piles CR2450 (Aqara annonce environ 3 ans en Zigbee, environ 2 ans en Thread) et est affiché à 49,99 $ dans la boutique américaine d\'Aqara (vérifié le 18 décembre 2026), pour une portée annoncée jusqu\'à 6
- Les alertes de stationnement prolongé reposent sur une logique de minuterie ajoutée à un capteur de présence : dans Home Assistant, l\'automatisation se déclenche quand l\'entité de présence reste active au-delà d\'une durée définie, par exemple une salle de bain occupée pendant 30 minutes. Les prod
- Dans la boutique américaine d\'Aqara, vérifiée le 18 décembre 2026, le FP2 est affiché à 82,99 $ et le FP300 sur piles à 49,99 $ ; les prix d\'autres vendeurs diffèrent. Un montage DIY avec un module Hi-Link LD2410, LD2410C ou LD2450 et une carte ESP32 revient à environ 10–20 $ de pièces, une estima
- Quel module radar choisir pour la détection de présence ?
- Pour une personne qui peut rester totalement immobile, commencez par le Hi-Link LD2410C, dont le manuel couvre la présence en mouvement et immobile. Choisissez le LD2450 si vous avez besoin de la position de trois cibles mobiles au maximum, et un capteur fini comme l\'Aqara FP2 ou FP300 si vous ne v
- Existe-t-il un capteur radar bon marché et basse consommation pour détecter les personnes ?
- Bon marché, oui : un montage DIY avec un module de la classe LD2410 et une carte ESP32 revient à environ 10–20 $ de pièces, une estimation qui varie selon le vendeur. Basse consommation, pas vraiment : le manuel du LD2410C indique 79 mA en moyenne sous 5 V et celui du LD2450 120 mA ; prévoyez une al
- [Aqara: FP2 Presence Sensor – page produit](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – page produit](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [boutique américaine Aqara: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [boutique américaine Aqara: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – manuel v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – manuel v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – documentation du composant](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – documentation du composant](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: intégration HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)
- レーダー式人感センサー：カメラなしで在室検知（2026年）
- mmWaveレーダーセンサーは、画像を一切撮影することなく部屋の在室状況や呼吸のような微小な動きまで検知できるため、プレゼンスベースの自動化においてカメラよりプライバシーに配慮した代替手段となります。Aqara FP2（Aqara米国ストアの定価82.99ドル、2026年12月18日確認）はすぐに使えるオプションであり、Hi-LinkのLD2410/LD2410C/LD2450モジュール（ESP32ボードを使ったDIY ESPHomeビルドで約10〜20ドル、販売店によって変わる目安）は一般的な低コストの選択肢です。この記事では、レーダー式人感検知の仕組み、どのモジュールを選ぶか、どこに取り付
- レーダー式人感センサーは、カメラなしで静止した人も検知します。LD2410C、LD2450、Aqara FP2とFP300を価格・電源・設置で比較し、誤検知の対策も解説。
- **レーダー（mmWave）式人感センサーは、じっとしている人がいる部屋でも、画像を撮らずに在室を検知します。静止した人の検知ではPIRより優れ、カメラよりプライバシーに配慮できます。完成品はAqara FP2、自作はHi-Link LD2410CとESP32です。**
- はい — mmWaveレーダー人感センサーは、電波を使って動きや呼吸のような微小な動きを感知することで、じっと座っている場合を含め、誰かが部屋にいるかどうかを検知でき、画像は一切撮影しません。これは、静止している人を短いタイムアウト後に検知しなくなるパッシブ赤外線（PIR）人感センサーの主な弱点を解決します。Aqara FP2（Aqara米国ストアの定価82.99ドル、有線、Wi-Fi + Bluetooth、ハブ不要）はすぐに使えるオプションで、HomeKitコントローラー連携を通じてHome Assistantとローカルでペアリングできます。Hi-LinkのLD2410/LD2410C/L
- Aqara FP2：定価82.99ドル、すぐに使える、HomeKitコントローラー経由でHome Assistantとローカルにペアリング
- すぐに使えるオプション：Aqara FP2（定価82.99ドル、有線、ハブ不要、HomeKitコントローラー経由でローカルにペアリング）。DIYオプション：Hi-Link LD2410/LD2410C/LD2450（ESP32ボードで約10〜20ドル、ESPHomeをネイティブサポート）
- 一部のレーダーセンサーは、単純な在室/不在の状態に加えて距離やゾーン情報も報告するため、自動化は部屋が在室かどうかだけでなく、部屋のどこに人がいるかにも反応できます — 例えばAqara FP2は、監視対象の部屋を最大30ゾーンに分割し、最大5人を同時に追跡できます。Aqaraはこの数値を、壁設置かつ40 m²以下の部屋での値とし、3人以下で最も良い結果になるとしています。
- **じっと座っている人を検知したい最初の自作には、LD2410Cから始めてください。動いている人の位置が必要ならLD2450、完成品のゾーンセンサーならAqara FP2、コンセントがない場所にはFP300です。**
- LD2410Cのマニュアルは、動いている人、立っている人、座っている人、横になっている人を対象にしています。仕様表の調整範囲は0.75〜6 mですが、冒頭の説明では最大5 mです。
- LD2450は動く対象を追跡するモジュールで、6 m以内の最大3つの対象の位置と速度を報告します。動きを前提にした設計のため、完全に静止している人が相手なら最初の選択肢としては安全ではありません。
- 安価でも省電力ではありません。5 Vで平均79 mAと120 mAを消費するため、両モジュールともUSBまたはACアダプター向けで、マニュアルは200 mAを超える電源を求めています。電池で使うならFP300のような完成品の電池式センサーを検討してください。
- ESPHomeには両方の組み込みコンポーネントがあります。LD2410用は動作と静止の在室、距離、ゲートごとの感度を、LD2450用は対象の位置と設定可能なゾーンを提供します。
- **誤検知の多くは、動くもの、強く反射するもの、センサーの背後にあるものが原因です。そのため取り付けと調整は、モジュール選びと同じくらい重要です。**
- Hi-Linkのマニュアルは、ペット、揺れるカーテン、送風口に向いた大きな植物、エアコン、扇風機、強い反射物を干渉源として挙げています。
- LD2410Cについてマニュアルは、高さ2.6〜3 mの天井設置か1.5〜2 mの壁設置を、LD2450については1.5〜2 mの壁設置を推奨しています。
- LD2410Cはモジュールの背後の動きを拾うことがあります。マニュアルは背面に金属シールドを推奨し、前面のカバーに金属を含めないよう求めています。
- 部屋ごとに検知範囲と感度を設定してください。ESPHomeのLD2410の背景キャリブレーションには、ファームウェアV2.44以降と無人の部屋が必要です。
- LD2410CはBluetoothを備え、初期パスワードはHiLinkです。近くの人に設定を変えられないよう、パスワードを変更するかBluetoothをオフにしてください。
- 複数の24 GHzレーダーモジュールを互いに向き合わせないでください。
- 湿気の多い部屋：AqaraはFP2センサーをIPX5としていますが、USB-A電源アダプターと壁のコンセントは防水である必要があるとしています。ACアダプターを分解したり固定配線を変更したりせず、現地の電気に関する規則に従ってください。これは一般的な情報であり、電気工事の助言ではありません。不明な場合は有資格の電気工事士に相談してください。
- Aqara FP2はWi-Fi（2.4GHz）とBluetoothで接続し、ローカルのHomeKitコントローラー連携を通じてHome Assistantとペアリングします — Aqaraハブは不要です。ただしAqaraは、一部の新機能にはAqaraのサブスクリプションが必要な場合があるとしています。Hi-Link LD2410/LD2410C/LD2450ベースのDIYビルドは、本来ローカルであるESPHomeを使ってESP32上で動作します。ローカル制御が重要な場合は、購入前に具体的な製品の連携方法を確認してください — 市場のすべてのレーダーセンサーがクラウド依存を回避しているわけではあ
- 電池式の選択肢：Aqara FP300はPIRと60GHz mmWaveレーダーを組み合わせ、CR2450電池2個で動作します（Aqara公表値でZigbeeなら約3年、Threadなら約2年）。Aqara米国ストアの定価は49.99ドル（2026年12月18日確認）で、公称検知距離は最大6mです。Wi-FiではなくZigbeeコーディネーターまたはThreadボーダールーター経由でペアリングするため、近くにコンセントがない部屋に向いています。
- 長時間滞在のアラートは、在室センサーにタイマーを組み合わせた仕組みです。Home Assistantでは、在室エンティティが設定時間（例：バスルームが30分間使用中）を超えてオンのままのときに動作させます。業務用トイレ向け製品も同様の仕組みで、調整可能なタイマーを使い、カメラなしと謳っています。ただしプライバシーや精度に関する主張はメーカーによるもので、独立した検証ではありません。
- 2026年12月18日に確認したAqara米国ストアの定価は、FP2が82.99ドル、電池式のFP300が49.99ドルです。他の販売店の価格は異なります。Hi-LinkのLD2410、LD2410C、LD2450モジュールとESP32ボードを使う自作は、部品代で約10〜20ドルが目安です。購入前に現在の価格を確認してください。
- レーダー式の人感センサーにはどのモジュールを選べばよいですか？
- 完全にじっとしている可能性がある人を検知するなら、マニュアルが動作と静止の在室を対象にしているHi-Link LD2410Cから始めてください。動く対象3つまでの位置が必要ならLD2450、自作したくない場合はAqara FP2やFP300のような完成品を選びます。
- 安くて省電力な人体検知用レーダーセンサーはありますか？
- 安いものはあります。LD2410クラスのモジュールとESP32ボードの自作なら部品代は約10〜20ドルで、販売店によって変わる目安です。省電力とは言えません。LD2410Cのマニュアルは5 Vで平均79 mA、LD2450は120 mAとしているため、USBか商用電源を前提にしてください。電池で使うなら、Aqara FP300のようなPIRとレーダーの完成品が適しています。
- [Aqara: FP2 Presence Sensor – 製品ページ](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – 製品ページ](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [Aqara米国ストア: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [Aqara米国ストア: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – マニュアル v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – マニュアル v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – コンポーネント文書](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – コンポーネント文書](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: HomeKit Device連携](https://www.home-assistant.io/integrations/homekit_controller/)
- 雷达人体存在传感器：无需摄像头的检测指南（2026年）
- 毫米波（mmWave）雷达传感器可以检测房间的占用情况，甚至呼吸等微小动作，而无需捕获任何图像，这使其成为基于存在感应自动化时比摄像头更注重隐私的替代方案。Aqara FP2（Aqara美国商店标价82.99美元，2026年12月18日核实）是一款即插即用的选择，而Hi-Link的LD2410/LD2410C/LD2450模块（配合ESP32开发板进行DIY ESPHome构建，约10–20美元，为估算值，因卖家而异）是常见的低成本方案。本文介绍雷达存在感应的工作原理、该选哪个模块、安装在哪里、它在哪些方面优于摄像头或运动传感器，以及如何将其接入Home Assistant。
- 雷达人体存在传感器无需摄像头即可发现静坐的人。从价格、供电和安装位置比较LD2410C、LD2450、Aqara FP2与FP300，并说明如何减少误报。
- **雷达（毫米波）存在传感器不拍摄任何图像，就能发现房间里有人，即使对方静坐不动。检测静止的人，它胜过PIR运动传感器，也比摄像头更注重隐私。现成产品：Aqara FP2；自制：Hi-Link LD2410C加ESP32。**
- 可以——毫米波雷达存在传感器通过无线电波感应运动和呼吸等微小动作，即使有人一动不动地坐着，也能检测出房间是否有人，且不捕获任何图像。这解决了被动红外（PIR）运动传感器的主要局限：在短暂超时后就无法再检测静止不动的人。Aqara FP2（Aqara美国商店标价82.99美元，有线连接，Wi-Fi + 蓝牙，无需网关）是一款即插即用的产品，可通过HomeKit Controller集成在本地与Home Assistant配对；Hi-Link的LD2410/LD2410C/LD2450模块（配合ESP32开发板DIY ESPHome构建，约10–20美元）则是更便宜、需要更多动手操作的方案，原生支
- Aqara FP2：标价82.99美元，即插即用，通过HomeKit Controller在本地与Home Assistant配对
- 即插即用方案：Aqara FP2（标价82.99美元，有线，无需网关，通过HomeKit Controller在本地配对）。DIY方案：Hi-Link LD2410/LD2410C/LD2450（配合ESP32开发板约10–20美元，原生支持ESPHome）
- 除了简单的占用/未占用状态外，一些雷达传感器还能报告距离和区域信息，使自动化不仅能响应房间是否有人，还能响应房间内的具体位置——例如Aqara FP2可将监测房间划分为最多30个区域，并可同时追踪最多5人。Aqara称这些数值适用于壁装、面积不超过40平方米的房间，且人数不超过三人时效果最好。
- **第一次自制、需要发现静坐的人，请从LD2410C开始。需要移动人员的位置选LD2450，需要现成的分区传感器选Aqara FP2，附近没有插座时选FP300。**
- LD2410C手册涵盖运动、站立、静坐和躺卧的人。其规格表给出0.75–6米的可调范围，而手册简介则称最远5米。
- LD2450是运动目标跟踪模块：可报告6米内最多三个目标的位置和速度。它围绕运动设计，因此对于完全静止的人，并不是更稳妥的首选。
- 便宜不等于省电：两款模块在5 V下平均电流分别为79 mA和120 mA，适合USB或电源适配器供电，手册要求电源能力大于200 mA。需要电池供电时，请考虑FP300这类成品电池传感器。
- ESPHome为两者都提供内置组件：LD2410组件提供运动与静止存在、距离和各距离门灵敏度；LD2450组件提供目标位置和可配置区域。
- **许多误触发来自会移动、反射强烈或位于传感器背后的物体，因此安装和调校与模块本身同样重要。**
- Hi-Link手册将宠物、摆动的窗帘、正对出风口的大型植物、空调、风扇和强反射物列为干扰源。
- 对于LD2410C，手册建议吸顶安装高度2.6–3米或壁装1.5–2米；对于LD2450，建议壁装1.5–2米。
- LD2410C可能探测到模块背后的运动；手册建议在背面加金属屏蔽，且正面外壳不得含金属。
- 按房间分别设置探测距离和灵敏度。ESPHome中LD2410的背景校准需要V2.44或更高版本固件，且房间内无人。
- LD2410C带蓝牙，默认密码为HiLink：请修改密码或关闭蓝牙，避免附近的人更改设置。
- 潮湿房间：Aqara称FP2传感器为IPX5防护，但要求USB-A电源适配器和墙上插座具备防水条件。请勿拆开电源适配器或改动固定布线，并遵守当地电气规范。本内容为一般性信息，并非电气建议；如有疑问，请咨询有资质的电工。
- Aqara FP2通过Wi-Fi（2.4GHz）加蓝牙连接，并通过本地HomeKit Controller集成与Home Assistant配对——无需Aqara网关；Aqara提示部分新功能可能需要Aqara订阅。基于Hi-Link LD2410/LD2410C/LD2450的DIY构建运行在ESP32上，使用天生本地化的ESPHome。如果本地控制对你很重要，购买前请确认具体产品的集成方式——并非市场上所有雷达传感器都能避免云依赖。
- 电池供电选项：Aqara FP300结合PIR与60 GHz mmWave雷达，使用两节CR2450电池（Aqara称Zigbee模式约3年、Thread模式约2年），Aqara美国商店标价49.99美元（2026年12月18日核实），标称探测距离最远6米。它通过Zigbee协调器或Thread边界路由器配对，而非Wi-Fi，适合附近没有插座的房间。
- 滞留提醒是在存在传感器之上叠加计时逻辑：在Home Assistant中，当存在实体持续为开启状态超过设定时间（例如卫生间被占用30分钟）时触发。商用厕所产品采用相同模式，使用可调计时并宣传“无摄像头”；这些隐私和准确性说法来自厂商，而非独立测试。
- 2026年12月18日核实的Aqara美国商店标价：FP2为82.99美元，电池供电的FP300为49.99美元；其他卖家价格会有差异。使用Hi-Link LD2410、LD2410C或LD2450模块搭配ESP32开发板自制，零件约10–20美元，为估算值。购买前请核实当前价格。
- 如果对象可能完全静坐不动，请从Hi-Link LD2410C开始，其手册涵盖运动和静止存在。需要最多三个移动目标的位置时选LD2450；不想自己动手时，选Aqara FP2或FP300这类成品。
- 便宜的有：用LD2410级模块加ESP32开发板自制，零件约10–20美元，为估算值，因卖家而异。省电则谈不上：LD2410C手册标注5 V下平均79 mA，LD2450手册为120 mA，请按USB或市电供电规划。需要电池供电时，Aqara FP300这类PIR加雷达的成品更合适。
- [Aqara: FP2 Presence Sensor – 产品页面](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – 产品页面](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [Aqara美国商店: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [Aqara美国商店: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – 手册 v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – 手册 v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – 组件文档](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – 组件文档](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: HomeKit Device集成](https://www.home-assistant.io/integrations/homekit_controller/)
- Sensor de presencia por radar sin cámara: guía (2026)
- Los sensores de radar mmWave detectan la ocupación de una habitación e incluso micromovimientos como la respiración sin capturar ninguna imagen, lo que los convierte en una alternativa más respetuosa con la privacidad que una cámara para automatizaciones basadas en presencia. El Aqara FP2 (82,99 $ d
- Los sensores de presencia por radar detectan a una persona quieta sin cámara. LD2410C, LD2450, Aqara FP2 y FP300 según precio, consumo y montaje.
- **Un sensor de presencia por radar (mmWave) sabe que una habitación está ocupada, incluso por alguien quieto, sin capturar imágenes. Supera al PIR con personas quietas y respeta más la privacidad que una cámara. Listo para usar: Aqara FP2. DIY: Hi-Link LD2410C con ESP32.**
- Sí: los sensores de presencia por radar mmWave detectan si hay alguien en una habitación, incluso cuando está sentado sin moverse, mediante la detección de movimiento y micromovimientos (como la respiración) a través de ondas de radio, sin capturar ninguna imagen. Esto resuelve la principal limitaci
- Aqara FP2: 82,99 $ de precio de lista, listo para usar, se empareja localmente con Home Assistant a través de HomeKit Controller
- Hi-Link LD2410/LD2410C/LD2450: unos 10-20 $ como montaje DIY con ESPHome, soporte nativo de componentes ESPHome
- Qué módulo o sensor de radar elegir
- La colocación decide la fiabilidad
- Opción lista para usar: Aqara FP2 (82,99 $ de precio de lista, con cable, sin necesidad de hub, se empareja localmente a través de HomeKit Controller). Opción DIY: Hi-Link LD2410/LD2410C/LD2450 (unos 10-20 $ con una placa ESP32, soporte nativo de ESPHome)
- Algunos sensores de radar informan de la distancia y la zona además de un simple estado ocupado/desocupado, lo que permite que las automatizaciones reaccionen según dónde se encuentra alguien en la habitación, no solo si está ocupada: el Aqara FP2, por ejemplo, divide una habitación monitorizada en 
- Qué módulo o sensor de radar elegir
- **Para un primer montaje DIY que deba detectar a alguien sentado sin moverse, empieza con el LD2410C. Elige el LD2450 para la posición de personas en movimiento, el Aqara FP2 como sensor de zonas ya montado y el FP300 donde no haya enchufe.**
- Movimiento y quietud, distancia
- Posición de 3 blancos móviles
- Hasta 30 zonas, 5 personas
- El manual del LD2410C contempla personas en movimiento, de pie, sentadas y tumbadas. Su tabla de especificaciones indica un alcance ajustable de 0,75–6 m, mientras que su introducción habla de hasta 5 m.
- El LD2450 es un módulo de seguimiento de blancos en movimiento: informa la posición y la velocidad de hasta tres blancos en un radio de 6 m. Está pensado para el movimiento, así que no es la primera opción más segura para una persona totalmente quieta.
- Barato no significa bajo consumo: con 79 mA y 120 mA de media a 5 V, ambos módulos son para alimentación USB o con adaptador, y los manuales piden una fuente de más de 200 mA. Para funcionar con pilas, mira un sensor ya montado como el FP300.
- ESPHome tiene un componente integrado para ambos: el del LD2410 ofrece presencia en movimiento y en quietud, distancia y sensibilidad por puerta; el del LD2450, posiciones de los blancos y zonas configurables.
- La colocación decide la fiabilidad
- **Muchas falsas activaciones proceden de cosas que se mueven, reflejan mucho o están detrás del sensor, así que el montaje y el ajuste importan tanto como el módulo.**
- Los manuales de Hi-Link citan como fuentes de interferencia las mascotas, las cortinas que se mueven, las plantas grandes frente a una salida de aire, los aires acondicionados, los ventiladores y los reflectores fuertes.
- Para el LD2410C, el manual propone montaje en techo a 2,6–3 m o en pared a 1,5–2 m; para el LD2450, en pared a 1,5–2 m.
- El LD2410C puede captar movimiento detrás del módulo; el manual propone un blindaje metálico ahí, y la tapa delantera no debe contener metal.
- Ajusta el alcance y la sensibilidad en cada habitación. La calibración de fondo del LD2410 en ESPHome requiere firmware V2.44 o posterior y la habitación vacía.
- El LD2410C tiene Bluetooth con la contraseña predeterminada HiLink: cámbiala o desactiva el Bluetooth para que personas cercanas no puedan alterar los ajustes.
- No apuntes varios módulos de radar de 24 GHz entre sí.
- Estancias húmedas: Aqara califica el sensor FP2 como IPX5, pero indica que el adaptador USB-A y el enchufe de pared deben ser estancos. No abras adaptadores de corriente ni modifiques la instalación fija, y cumple la normativa eléctrica local. Es información general, no asesoramiento eléctrico; en c
- El Aqara FP2 se conecta por Wi-Fi (2,4 GHz) además de Bluetooth, y se empareja con Home Assistant mediante la integración local de HomeKit Controller, no se necesita un hub Aqara; Aqara advierte de que algunas funciones nuevas pueden requerir una suscripción de Aqara. Los montajes DIY basados en Hi-
- Opción con batería: el Aqara FP300 combina PIR y radar mmWave de 60 GHz, funciona con dos pilas CR2450 (Aqara indica unos 3 años con Zigbee y unos 2 con Thread) y figura a 49,99 $ en la tienda estadounidense de Aqara (comprobado el 18 de diciembre de 2026), con un alcance declarado de hasta 6 m. Se 
- Las alertas de permanencia prolongada son lógica de temporizador sobre un sensor de presencia: en Home Assistant, la automatización se dispara cuando la entidad de presencia permanece activa más de un tiempo definido, por ejemplo un baño ocupado durante 30 minutos. Los productos comerciales para ase
- En la tienda estadounidense de Aqara, comprobada el 18 de diciembre de 2026, el FP2 figura a 82,99 $ y el FP300 a pilas a 49,99 $; los precios de otros vendedores difieren. Un montaje DIY con un módulo Hi-Link LD2410, LD2410C o LD2450 y una placa ESP32 cuesta unos 10-20 $ en piezas, una estimación. 
- ¿Qué módulo de radar debo usar para detectar presencia?
- Para una persona que puede quedarse totalmente quieta, empieza con el Hi-Link LD2410C, cuyo manual contempla la presencia en movimiento y en reposo. Elige el LD2450 si necesitas la posición de hasta tres blancos móviles, y un sensor ya montado como el Aqara FP2 o FP300 si no quieres construir uno.
- ¿Hay un sensor de radar barato y de bajo consumo para detectar personas?
- Barato, sí: un montaje DIY con un módulo de la clase LD2410 y una placa ESP32 cuesta unos 10-20 $ en piezas, una estimación que varía según el vendedor. De bajo consumo, en realidad no: el manual del LD2410C indica 79 mA de media a 5 V y el del LD2450, 120 mA, así que prevé alimentación USB o de red
- [Aqara: FP2 Presence Sensor – página del producto](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – página del producto](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [tienda estadounidense de Aqara: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [tienda estadounidense de Aqara: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – manual v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – manual v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – documentación del componente](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – documentación del componente](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: integración HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)
- Sensor de presença por radar sem câmera: guia (2026)
- Sensores de radar mmWave detectam a ocupação de um ambiente e até micromovimentos como a respiração sem captar nenhuma imagem, tornando-os uma alternativa mais respeitosa com a privacidade do que uma câmera para automações baseadas em presença. O Aqara FP2 (US$ 82,99 de preço de tabela na loja da Aq
- Sensores de presença por radar percebem uma pessoa parada sem câmera. LD2410C, LD2450, Aqara FP2 e FP300 comparados por preço, consumo e instalação.
- **Um sensor de presença por radar (mmWave) percebe que um ambiente está ocupado, mesmo por alguém parado, sem captar imagens. Supera o PIR com pessoas paradas e respeita mais a privacidade que uma câmera. Pronto: Aqara FP2. DIY: Hi-Link LD2410C com ESP32.**
- Sim — sensores de presença por radar mmWave detectam se há alguém em um ambiente, mesmo quando essa pessoa está sentada e parada, sensoriando movimento e micromovimentos (como a respiração) via ondas de rádio, sem captar nenhuma imagem. Isso resolve a principal limitação dos sensores de movimento po
- Aqara FP2: US$ 82,99 de preço de tabela, pronto para uso, conecta-se localmente ao Home Assistant via HomeKit Controller
- Hi-Link LD2410/LD2410C/LD2450: cerca de US$ 10-20 em montagem DIY com ESPHome, suporte nativo a componentes ESPHome
- Qual módulo ou sensor de radar escolher
- A instalação define a confiabilidade
- Opção pronta para uso: Aqara FP2 (US$ 82,99 de preço de tabela, com fio, sem necessidade de hub, conecta-se localmente via HomeKit Controller). Opção DIY: Hi-Link LD2410/LD2410C/LD2450 (cerca de US$ 10-20 com uma placa ESP32, suporte nativo ao ESPHome)
- Alguns sensores de radar informam distância e informações de zona além de um simples estado ocupado/desocupado, permitindo que automações reajam a onde alguém está no ambiente, não apenas se o ambiente está ocupado — o Aqara FP2, por exemplo, divide um ambiente monitorado em até 30 zonas e pode rast
- Qual módulo ou sensor de radar escolher
- **Para uma primeira montagem DIY que precise perceber alguém sentado e parado, comece pelo LD2410C. Escolha o LD2450 para posições de pessoas em movimento, o Aqara FP2 como sensor de zonas pronto e o FP300 onde não houver tomada.**
- Movimento e parado, distância
- Posição de 3 alvos móveis
- O manual do LD2410C contempla pessoas em movimento, em pé, sentadas e deitadas. A tabela de especificações indica alcance ajustável de 0,75–6 m, enquanto a introdução fala em até 5 m.
- O LD2450 é um módulo de rastreamento de alvos em movimento: informa posição e velocidade de até três alvos em um raio de 6 m. Ele é voltado ao movimento, portanto não é a primeira escolha mais segura para uma pessoa totalmente parada.
- Barato não significa baixo consumo: com média de 79 mA e 120 mA a 5 V, os dois módulos são para alimentação USB ou por fonte, e os manuais pedem uma fonte acima de 200 mA. Para usar pilhas, considere um sensor pronto como o FP300.
- O ESPHome tem componente próprio para os dois: o do LD2410 expõe presença em movimento e parada, distância e sensibilidade por faixa; o do LD2450, posições dos alvos e zonas configuráveis.
- A instalação define a confiabilidade
- **Muitos acionamentos falsos vêm de coisas que se movem, refletem muito ou ficam atrás do sensor, por isso a instalação e o ajuste importam tanto quanto o módulo.**
- Os manuais da Hi-Link citam como fontes de interferência animais de estimação, cortinas balançando, plantas grandes diante de uma saída de ar, ar-condicionado, ventiladores e refletores fortes.
- Para o LD2410C, o manual sugere instalação no teto a 2,6–3 m ou na parede a 1,5–2 m; para o LD2450, na parede a 1,5–2 m.
- O LD2410C pode captar movimento atrás do módulo; o manual sugere uma blindagem metálica ali, e a tampa frontal não pode conter metal.
- Ajuste alcance e sensibilidade em cada cômodo. A calibração de fundo do LD2410 no ESPHome exige firmware V2.44 ou mais recente e o ambiente vazio.
- O LD2410C tem Bluetooth com a senha padrão HiLink: troque-a ou desligue o Bluetooth para que pessoas próximas não alterem as configurações.
- Não aponte vários módulos de radar de 24 GHz um para o outro.
- Ambientes úmidos: a Aqara classifica o sensor FP2 como IPX5, mas diz que o adaptador USB-A e a tomada de parede precisam ser à prova d’água. Não abra fontes nem altere a fiação fixa, e siga as normas elétricas locais. Esta é uma informação geral, não uma orientação elétrica; em caso de dúvida, consu
- O Aqara FP2 se conecta via Wi-Fi (2,4 GHz) mais Bluetooth, e se conecta ao Home Assistant através da integração local HomeKit Controller — não é preciso um hub Aqara; a Aqara avisa que alguns recursos novos podem exigir uma assinatura Aqara. Montagens DIY baseadas em Hi-Link LD2410/LD2410C/LD2450 ro
- Opção a bateria: o Aqara FP300 combina PIR e radar mmWave de 60 GHz, funciona com duas pilhas CR2450 (a Aqara informa cerca de 3 anos com Zigbee e cerca de 2 anos com Thread) e aparece por US$ 49,99 na loja da Aqara nos EUA (verificado em 18 de dezembro de 2026), com alcance declarado de até 6 m. El
- Alertas de permanência prolongada são lógica de temporizador sobre um sensor de presença: no Home Assistant, a automação dispara quando a entidade de presença permanece ativa por mais que um tempo definido, por exemplo um banheiro ocupado por 30 minutos. Produtos comerciais para banheiros públicos u
- Na loja da Aqara nos EUA, verificada em 18 de dezembro de 2026, o FP2 aparece por US$ 82,99 e o FP300 a pilhas por US$ 49,99; os preços de outros vendedores são diferentes. Uma montagem DIY com um módulo Hi-Link LD2410, LD2410C ou LD2450 e uma placa ESP32 custa cerca de US$ 10-20 em peças, uma estim
- Qual módulo de radar usar para detecção de presença?
- Para uma pessoa que pode ficar totalmente parada, comece pelo Hi-Link LD2410C, cujo manual contempla presença em movimento e parada. Escolha o LD2450 quando precisar da posição de até três alvos móveis, e um sensor pronto como o Aqara FP2 ou FP300 se não quiser montar o seu.
- Existe um sensor de radar barato e de baixo consumo para detectar pessoas?
- Barato, sim: uma montagem DIY com um módulo da classe LD2410 e uma placa ESP32 custa cerca de US$ 10-20 em peças, uma estimativa que varia conforme o vendedor. De baixo consumo, na prática não: o manual do LD2410C indica média de 79 mA a 5 V e o do LD2450, 120 mA, então planeje alimentação USB ou da
- [Aqara: FP2 Presence Sensor – página do produto](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – página do produto](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [loja da Aqara nos EUA: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [loja da Aqara nos EUA: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – manual v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – manual v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – documentação do componente](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – documentação do componente](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: integração HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)
- مستشعر الحضور بالرادار دون كاميرا: دليل (2026)
- تكتشف مستشعرات الرادار بموجات المليمتر (mmWave) إشغال الغرفة، بل وحتى الحركات الدقيقة مثل التنفس، دون التقاط أي صورة، مما يجعلها بديلاً أكثر مراعاة للخصوصية من الكاميرا في أتمتة قائمة على الحضور. يُعد Aqara FP2 (بسعر معلن 82.99 دولارًا في متجر Aqara الأمريكي، تم التحقق منه في 18 ديسمبر 2026) خيارًا 
- تكتشف مستشعرات الحضور بالرادار شخصًا ساكنًا دون كاميرا. قارن LD2410C وLD2450 وAqara FP2 وFP300 من حيث السعر والطاقة ومكان التركيب.
- **يعرف مستشعر الحضور بالرادار (mmWave) أن الغرفة مشغولة، حتى بشخص ساكن، دون التقاط أي صورة. وهو أفضل من PIR مع الساكنين وأكثر مراعاة للخصوصية من الكاميرا. الجاهز: Aqara FP2. للتركيب الذاتي: Hi-Link LD2410C مع ESP32.**
- نعم — تكتشف مستشعرات الحضور بالرادار mmWave ما إذا كان هناك شخص في الغرفة، حتى عندما يكون جالسًا بلا حراك، من خلال استشعار الحركة والحركات الدقيقة (مثل التنفس) عبر موجات الراديو، دون التقاط أي صورة. يحل هذا القيد الرئيسي لمستشعرات الحركة بالأشعة تحت الحمراء السلبية (PIR)، التي تتوقف عن اكتشاف الشخص 
- Aqara FP2: سعر معلن 82.99 دولارًا، جاهز للاستخدام، يقترن محليًا بـ Home Assistant عبر HomeKit Controller
- Hi-Link LD2410/LD2410C/LD2450: نحو 10-20 دولارًا كمشروع تركيب ذاتي باستخدام ESPHome، مع دعم أصلي لمكونات ESPHome
- أي وحدة أو مستشعر رادار تختار
- مكان التركيب يحدد الموثوقية
- خيار جاهز للاستخدام: Aqara FP2 (سعر معلن 82.99 دولارًا، سلكي، دون الحاجة إلى محور، يقترن محليًا عبر HomeKit Controller). خيار تركيب ذاتي: Hi-Link LD2410/LD2410C/LD2450 (نحو 10-20 دولارًا مع لوحة ESP32، مع دعم أصلي لـ ESPHome)
- تُبلغ بعض مستشعرات الرادار عن معلومات المسافة والمنطقة بالإضافة إلى حالة بسيطة مشغول/غير مشغول، مما يتيح للأتمتة الاستجابة لمكان وجود الشخص داخل الغرفة، وليس فقط ما إذا كانت الغرفة مشغولة — فمثلًا يقسّم Aqara FP2 الغرفة المراقَبة إلى ما يصل إلى 30 منطقة، ويمكنه تتبع ما يصل إلى 5 أشخاص في آنٍ واحد. و
- أي وحدة أو مستشعر رادار تختار
- **لأول مشروع تركيب ذاتي يجب أن يلاحظ شخصًا جالسًا بلا حراك، ابدأ بـ LD2410C. اختر LD2450 لمواقع الأشخاص المتحركين، وAqara FP2 كمستشعر مناطق جاهز، وFP300 حيث لا يوجد مأخذ كهرباء.**
- يشمل دليل LD2410C الأشخاص المتحركين والواقفين والجالسين والمستلقين. ويذكر جدول مواصفاته مدى قابلًا للضبط بين 0.75 و6 م، بينما تقول مقدمته إنه يصل إلى 5 م.
- LD2450 وحدة لتتبع الأهداف المتحركة: تبلّغ عن موقع وسرعة ما يصل إلى ثلاثة أهداف ضمن 6 م. وهي مبنية على الحركة، لذا ليست الخيار الأول الأكثر أمانًا لشخص ساكن تمامًا.
- الرخيص لا يعني منخفض الاستهلاك: بمتوسط 79 mA و120 mA عند 5 V تناسب الوحدتان مقبس USB أو محول التيار، ويطلب الدليلان مصدرًا يزيد على 200 mA. للتشغيل بالبطارية انظر إلى مستشعر جاهز مثل FP300.
- يوفر ESPHome مكوّنًا مدمجًا لكليهما: مكوّن LD2410 يعرض الحضور المتحرك والساكن والمسافة وحساسية كل بوابة، ومكوّن LD2450 يعرض مواقع الأهداف ومناطق قابلة للإعداد.
- مكان التركيب يحدد الموثوقية
- **كثير من التفعيلات الكاذبة مصدرها أشياء تتحرك أو تعكس بقوة أو تقع خلف المستشعر، لذا يهم التركيب والضبط بقدر أهمية الوحدة نفسها.**
- تذكر أدلة Hi-Link الحيوانات الأليفة والستائر المتمايلة والنباتات الكبيرة المقابلة لمخرج الهواء والمكيّفات والمراوح والأسطح شديدة الانعكاس بوصفها مصادر تشويش.
- بالنسبة إلى LD2410C يقترح الدليل التركيب في السقف على ارتفاع 2.6–3 م أو على الجدار على 1.5–2 م، وبالنسبة إلى LD2450 على الجدار على 1.5–2 م.
- قد يلتقط LD2410C حركة خلف الوحدة؛ ويقترح الدليل درعًا معدنيًا هناك، ويجب ألا يحتوي الغطاء الأمامي على معدن.
- اضبط المدى والحساسية لكل غرفة. وتتطلب معايرة الخلفية لـ LD2410 في ESPHome برنامجًا ثابتًا V2.44 أو أحدث وغرفة خالية.
- يحتوي LD2410C على بلوتوث بكلمة المرور الافتراضية HiLink: غيّرها أو أوقف البلوتوث حتى لا يتمكن من حولك من تغيير الإعدادات.
- لا توجّه عدة وحدات رادار 24 GHz بعضها نحو بعض.
- الغرف الرطبة: تصنّف Aqara مستشعر FP2 بدرجة IPX5 لكنها تنص على أن محول الطاقة USB-A ومأخذ الجدار يجب أن يكونا مقاومين للماء. لا تفتح محولات التيار ولا تغيّر التمديدات الثابتة، واتبع القواعد الكهربائية المحلية. هذه معلومات عامة وليست استشارة كهربائية؛ استشر كهربائيًا مؤهلًا عند الشك.
- يتصل Aqara FP2 عبر واي فاي (2.4 جيجاهرتز) بالإضافة إلى بلوتوث، ويقترن بـ Home Assistant من خلال تكامل HomeKit Controller المحلي — ولا يلزم محور Aqara؛ وتنبّه Aqara إلى أن بعض الميزات الأحدث قد تتطلب اشتراك Aqara. تعمل مشاريع التركيب الذاتي المعتمدة على Hi-Link LD2410/LD2410C/LD2450 على لوحة ESP32 با
- خيار يعمل بالبطارية: يجمع Aqara FP300 بين PIR ورادار mmWave بتردد 60 GHz، ويعمل ببطاريتي CR2450 (تذكر Aqara نحو 3 سنوات مع Zigbee ونحو سنتين مع Thread)، وسعره المعلن في متجر Aqara الأمريكي 49.99 دولارًا (تم التحقق في 18 ديسمبر 2026)، بمدى معلن يصل إلى 6 م. يُقرن عبر منسّق Zigbee أو موجّه حدودي Threa
- تنبيهات البقاء المطوّل هي منطق مؤقّت فوق حساس تواجد: في Home Assistant تُشغَّل الأتمتة عندما يبقى كيان التواجد قيد التشغيل أطول من مدة محددة، مثل حمّام مشغول لمدة 30 دقيقة. وتستخدم منتجات دورات المياه التجارية النمط نفسه بمؤقّتات قابلة للضبط، وتسوّقه على أنه بلا كاميرا؛ ومزاعم الخصوصية والدقة هذه صا
- في متجر Aqara الأمريكي، بعد التحقق في 18 ديسمبر 2026، يبلغ السعر المعلن لـ FP2 82.99 دولارًا ولـ FP300 العامل بالبطارية 49.99 دولارًا؛ وتختلف أسعار البائعين الآخرين. أما التركيب الذاتي بوحدة Hi-Link من طراز LD2410 أو LD2410C أو LD2450 مع لوحة ESP32 فيكلف نحو 10-20 دولارًا للقطع، وهو تقدير. تحقق من ا
- أي وحدة رادار أستخدم لاكتشاف الحضور؟
- لشخص قد يجلس ساكنًا تمامًا، ابدأ بـ Hi-Link LD2410C الذي يشمل دليله الحضور المتحرك والساكن. اختر LD2450 عندما تحتاج إلى مواقع ما يصل إلى ثلاثة أهداف متحركة، ومستشعرًا جاهزًا مثل Aqara FP2 أو FP300 إذا لم ترغب في بنائه بنفسك.
- هل يوجد مستشعر رادار رخيص ومنخفض الطاقة لاكتشاف الأشخاص؟
- الرخيص موجود: مشروع تركيب ذاتي بوحدة من فئة LD2410 ولوحة ESP32 يكلف نحو 10-20 دولارًا للقطع، وهو تقدير يختلف حسب البائع. أما منخفض الطاقة فليس كذلك فعليًا: يذكر دليل LD2410C متوسط 79 mA عند 5 V ودليل LD2450 متوسط 120 mA، لذا خطط للتغذية عبر USB أو التيار الكهربائي. وللتشغيل بالبطارية يناسبك أكثر مست
- [Aqara: FP2 Presence Sensor – صفحة المنتج](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – صفحة المنتج](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [متجر Aqara الأمريكي: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [متجر Aqara الأمريكي: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – الدليل v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – الدليل v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – توثيق المكوّن](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – توثيق المكوّن](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: تكامل HomeKit Device](https://www.home-assistant.io/integrations/homekit_controller/)
- 카메라 없는 레이더 재실 센서: 선택과 설치 (2026년)
- mmWave 레이더 센서는 이미지를 전혀 촬영하지 않고도 방의 재실 여부는 물론 호흡과 같은 미세한 움직임까지 감지할 수 있어, 존재 감지 기반 자동화에서 카메라보다 프라이버시 친화적인 대안이 됩니다. Aqara FP2(Aqara 미국 스토어 표시가 82.99달러, 2026년 12월 18일 확인)는 바로 사용 가능한 옵션이며, Hi-Link의 LD2410/LD2410C/LD2450 모듈(ESP32 보드를 사용한 DIY ESPHome 빌드로 약 10~20달러, 판매처에 따라 달라지는 추정치)은 일반적인 저비용 대안입니다. 이 글에서는
- 레이더 재실 센서는 카메라 없이 가만히 앉은 사람도 감지합니다. LD2410C, LD2450, Aqara FP2·FP300을 가격, 전원, 설치 위치로 비교합니다.
- **레이더(mmWave) 재실 센서는 가만히 있는 사람이 있는 방도 이미지 촬영 없이 감지합니다. 정지한 사람 감지는 PIR보다 낫고 카메라보다 프라이버시 친화적입니다. 완제품은 Aqara FP2, 직접 제작은 Hi-Link LD2410C와 ESP32입니다.**
- 네 — mmWave 레이더 존재 센서는 전파를 통해 동작과 호흡 같은 미세한 움직임을 감지함으로써, 사람이 가만히 앉아 있을 때도 방에 사람이 있는지 감지할 수 있으며 이미지는 전혀 촬영하지 않습니다. 이는 짧은 시간이 지나면 가만히 있는 사람을 더 이상 감지하지 못하는 수동 적외선(PIR) 동작 센서의 주요 한계를 해결합니다. Aqara FP2(Aqara 미국 스토어 표시가 82.99달러, 유선, Wi-Fi + 블루투스, 허브 불필요)는 HomeKit Controller 연동을 통해 Home Assistant와 로컬로 페어링되는 
- Aqara FP2: 표시가 82.99달러, 바로 사용 가능, HomeKit Controller를 통해 Home Assistant와 로컬 페어링
- Hi-Link LD2410/LD2410C/LD2450: DIY ESPHome 빌드로 약 10~20달러, ESPHome 구성 요소 기본 지원
- 바로 사용 가능한 옵션: Aqara FP2(표시가 82.99달러, 유선, 허브 불필요, HomeKit Controller를 통해 로컬 페어링). DIY 옵션: Hi-Link LD2410/LD2410C/LD2450(ESP32 보드 포함 약 10~20달러, ESPHome 기본 지원)
- 일부 레이더 센서는 단순한 재실/공실 상태 외에도 거리와 구역 정보를 보고하여, 자동화가 방이 재실 중인지 여부뿐 아니라 사람이 방 안 어디에 있는지에도 반응할 수 있게 합니다 — 예를 들어 Aqara FP2는 감시 대상 방을 최대 30개 구역으로 나누고 최대 5명을 동시에 추적할 수 있습니다. Aqara는 이 수치가 벽 설치, 40m² 이하의 방 기준이며 3명 이하일 때 결과가 가장 좋다고 설명합니다.
- **가만히 앉아 있는 사람을 감지해야 하는 첫 DIY라면 LD2410C로 시작하세요. 움직이는 사람의 위치가 필요하면 LD2450, 완제품 구역 센서가 필요하면 Aqara FP2, 콘센트가 없는 곳에는 FP300을 선택하세요.**
- LD2410C 설명서는 움직이거나 서 있거나 앉아 있거나 누워 있는 사람을 다룹니다. 사양표에는 조절 범위가 0.75~6m로 나오지만 도입부에는 최대 5m라고 되어 있습니다.
- LD2450은 움직이는 대상을 추적하는 모듈로, 6m 안의 대상 최대 3개의 위치와 속도를 보고합니다. 움직임을 중심으로 설계되었기 때문에 완전히 가만히 있는 사람에게는 더 안전한 첫 선택이 아닙니다.
- 저렴하다고 저전력은 아닙니다. 5V에서 평균 79mA와 120mA이므로 두 모듈 모두 USB나 어댑터 전원에 적합하며, 설명서는 200mA가 넘는 전원을 요구합니다. 배터리로 쓰려면 FP300 같은 완제품 배터리 센서를 살펴보세요.
- ESPHome에는 두 모듈용 구성 요소가 모두 내장되어 있습니다. LD2410용은 움직임과 정지 재실, 거리, 게이트별 감도를 제공하고, LD2450용은 대상 위치와 설정 가능한 구역을 제공합니다.
- **오작동의 상당수는 움직이거나 강하게 반사하거나 센서 뒤에 있는 것에서 생기므로, 설치와 조정이 모듈만큼 중요합니다.**
- Hi-Link 설명서는 반려동물, 흔들리는 커튼, 송풍구를 향한 큰 화분, 에어컨, 선풍기, 강한 반사체를 간섭 요인으로 꼽습니다.
- LD2410C는 2.6~3m 천장 설치 또는 1.5~2m 벽 설치를, LD2450은 1.5~2m 벽 설치를 설명서가 권장합니다.
- LD2410C는 모듈 뒤쪽의 움직임도 감지할 수 있습니다. 설명서는 뒤쪽에 금속 차폐를 권장하며, 앞쪽 덮개에는 금속이 없어야 합니다.
- 방마다 감지 거리와 감도를 설정하세요. ESPHome의 LD2410 배경 보정에는 V2.44 이상의 펌웨어와 사람이 없는 방이 필요합니다.
- LD2410C에는 기본 비밀번호가 HiLink인 블루투스가 있습니다. 주변 사람이 설정을 바꾸지 못하도록 비밀번호를 바꾸거나 블루투스를 끄세요.
- 24GHz 레이더 모듈 여러 개를 서로 마주 보게 두지 마세요.
- 습한 공간: Aqara는 FP2 센서를 IPX5 등급이라고 하지만 USB-A 전원 어댑터와 벽면 콘센트는 방수여야 한다고 안내합니다. 전원 어댑터를 분해하거나 고정 배선을 변경하지 말고 현지 전기 규정을 따르세요. 이는 일반 정보이며 전기 자문이 아닙니다. 확실하지 않으면 자격을 갖춘 전기 기술자에게 문의하세요.
- Aqara FP2는 Wi-Fi(2.4GHz)와 블루투스로 연결되며, 로컬 HomeKit Controller 연동을 통해 Home Assistant와 페어링됩니다 — Aqara 허브는 필요하지 않습니다. 다만 Aqara는 일부 최신 기능에 Aqara 구독이 필요할 수 있다고 안내합니다. Hi-Link LD2410/LD2410C/LD2450 기반 DIY 빌드는 본질적으로 로컬인 ESPHome을 사용해 ESP32에서 구동됩니다. 로컬 제어가 중요하다면 구매 전 해당 제품의 구체적인 연동 방식을 확인하세요 — 시장의 모든 레이더 센서가 클
- 배터리 옵션: Aqara FP300은 PIR과 60GHz mmWave 레이더를 결합하고 CR2450 배터리 2개로 작동합니다(Aqara 발표 기준 Zigbee에서 약 3년, Thread에서 약 2년). Aqara 미국 스토어 표시가는 49.99달러(2026년 12월 18일 확인), 공칭 감지 거리는 최대 6m입니다. Wi-Fi 대신 Zigbee 코디네이터 또는 Thread 보더 라우터로 페어링하므로 근처에 콘센트가 없는 방에 적합합니다.
- 장시간 체류 알림은 재실 센서 위에 타이머 로직을 얹은 것입니다. Home Assistant에서는 재실 엔티티가 정해진 시간(예: 욕실 30분 사용 중) 이상 켜져 있을 때 자동화가 동작합니다. 상업용 화장실 제품도 조절 가능한 타이머로 같은 방식을 쓰며 카메라가 없다고 홍보합니다. 다만 개인정보 보호와 정확도에 관한 주장은 제조사 측 설명이며 독립 검증이 아닙니다.
- 2026년 12월 18일에 확인한 Aqara 미국 스토어 표시가는 FP2가 82.99달러, 배터리형 FP300이 49.99달러이며 다른 판매처의 가격은 다릅니다. Hi-Link LD2410, LD2410C, LD2450 모듈과 ESP32 보드로 직접 만들면 부품값이 약 10~20달러로 추정됩니다. 구매 전에 현재 가격을 확인하세요.
- 재실 감지에는 어떤 레이더 센서 모듈을 써야 하나요?
- 완전히 가만히 앉아 있을 수 있는 사람이라면 설명서가 움직임과 정지 재실을 모두 다루는 Hi-Link LD2410C로 시작하세요. 움직이는 대상 최대 3개의 위치가 필요하면 LD2450을, 직접 만들고 싶지 않다면 Aqara FP2나 FP300 같은 완제품을 고르세요.
- 사람 감지용으로 저렴하고 저전력인 레이더 센서가 있나요?
- 저렴한 것은 있습니다. LD2410급 모듈과 ESP32 보드로 직접 만들면 부품값이 약 10~20달러이며, 판매처에 따라 달라지는 추정치입니다. 저전력이라고 하기는 어렵습니다. LD2410C 설명서는 5V에서 평균 79mA, LD2450 설명서는 120mA로 명시하므로 USB나 상시 전원을 전제로 하세요. 배터리로 쓰려면 Aqara FP300 같은 PIR과 레이더 결합 완제품이 더 적합합니다.
- [Aqara: FP2 Presence Sensor – 제품 페이지](https://www.aqara.com/us/product/presence-sensor-fp2/)
- [Aqara: Presence Multi-Sensor FP300 – 제품 페이지](https://www.aqara.com/us/product/presence-multi-sensor-fp300/)
- [Aqara 미국 스토어: FP2](https://us.aqara.com/products/presence-sensor-fp2)
- [Aqara 미국 스토어: FP300](https://us.aqara.com/products/presence-multi-sensor-fp300)
- [Hi-Link HLK-LD2410C – 설명서 v1.00 (sudo.is)](https://www.sudo.is/docs/esphome/components/ld2410/HLK-LD2410C_manual_v1.00.pdf)
- [Hi-Link HLK-LD2450 – 설명서 v1.00 (Elemon)](https://www.elemon.com.ar/images/productos/hojas-de-datos/radar-modulos/hlk-ld2450.pdf)
- [ESPHome: LD2410 – 구성 요소 문서](https://esphome.io/components/sensor/ld2410/)
- [ESPHome: LD2450 – 구성 요소 문서](https://esphome.io/components/sensor/ld2450/)
- [Home Assistant: HomeKit Device 통합](https://www.home-assistant.io/integrations/homekit_controller/)

## Removed or replaced lines, 2026-12-18 (205 flagged, read line by line; same 12 field types in each of the 9 locales)

| Field | What was replaced | Why |
|---|---|---|
| seoTitle | "... without camera (2026)" wording | EN: GSC queries use "radar presence sensor"; JA: query 人感センサー レーダー式; other locales: data-free, names the sensor as a product. H1 title and hero unchanged. |
| metaDescription | "occupancy and overstay ... how mmWave works, cost" | Now names the four options compared and the still-person case the queries ask about. |
| leadAnswerBlock | Long lead with "$55–85" and "chips $10–20" | Outdated price range; shortened to a direct first-screen answer. Price and "check current listings" advice remain in intro and price FAQ. |
| intro | "$55–85 at major US retailers", "chips"; AR block had different figures (80–85 and 15–25) | Replaced by the Aqara US store list price checked 2026-12-18; "modules" is the correct term; AR mismatch fixed. |
| quickAnswerTop answer and FP2 bullet, TL;DR item | "$55–85" | Same price update. |
| DIY bullet | "~$10–20" | Same figure, now worded as a rough estimate (not a verified price). |
| Home Assistant FP2 item | "no Aqara hub or cloud account required" | No-cloud-account could not be verified; Aqara states no hub is required and that some newer features may need a subscription. |
| Home Assistant FP300 item | "launched at about $50" | Replaced by the current list price $49.99, checked 2026-12-18. |
| Loitering item | "vendor-set timers, typically 15–45 minutes" | No source for that range; a vendor page describes user-adjustable thresholds. |
| Price FAQ | Old range answer | Verified list prices for FP2 and FP300, DIY figure marked as estimate. |
| faqSchema object (6 questions and answers per locale) | Hand-written duplicate of the visible FAQ | It listed 6 of the visible questions. Removed so the FAQPage is generated from quickAnswerTop plus all visible FAQs; every question is still visible on the page. |
| dateModified, updatedDate | 2026-10 | Body changed on 2026-12-18. |
| Through-walls FAQ answer (all 9 locales) | "community testing shows ... glass and thin plywood" | Risk fix: no source for community testing, glass or plywood. Replaced by one attributed user report (Home Assistant community thread, added to Sources in all 9 locales). |
| ES Home Assistant FP2 item | dash punctuation | Comma splice fixed; wording otherwise unchanged. |

Additions made with these two risk and punctuation fixes (not in the automatic addition log above): the rewritten through-walls answer and one community source link per locale.

Third pass, 2026-12-18:

| Field (all 9 locales unless noted) | Removed | Why |
|---|---|---|
| DIY price (intro, quick answer, bullets, TL;DR, two FAQs) | "roughly $10–20" | Accuracy: now "from about $10" for the LD2410C build, based on listed prices (LCSC LD2410C-P $5.10, Seeed XIAO ESP32-C3 $4.90), with shipping, power supply and higher marketplace prices stated. Both pages added to Sources. |
| Radar vs. camera privacy bullet | "avoid the privacy trade-off of a camera entirely" | Risk fix: absolute claim; now states that no images are recorded and that presence data can still reveal when someone is home. |
| DE body text | "du" forms | Formal Sie throughout (docs/geo-translation.md, DE style). |

Fourth pass, 2026-12-18 (independent review), all 9 locales unless noted:

| Field | Removed or replaced | Why |
|---|---|---|
| Plain-terms snippet | Stationary-car comparison | Technically doubtful; replaced by breathing/micro-movement explanation. |
| How-it-works item | "can also work through some materials and doesn't need line-of-sight" | Too broad; now limited to what the LD2410C manual states (hidden in a non-metal housing). |
| Moisture callout | "must be waterproof" | Aqara says "should be waterproof". Added: self-built ESP32 sensor has no moisture rating. |
| FP300 item | "Zigbee coordinator or Thread border router" | Aqara product page names a Matter controller for Thread mode. |
| Loitering item | Two sentences on commercial restroom products | No vendor source listed on the page. |
| LD2450 item (ja, ar, ko) | Wording reading as "not safe" | Meaning drift from EN. |
| Community source link | post 732 | The quoted sentence is post 728. |


## 2026-12-18 (vs origin/main)
- Gibt es einen Radar-Präsenzmelder mit Zigbee und Netzbetrieb?
- Ein Beispiel ist der Sonoff SNZB-06P. Laut [Hersteller-Handbuch](https://help.sonoff.tech/docs/snzb-06p/) arbeitet er mit 5,8-GHz-Radar und Zigbee 3.0, wird über USB-C mit 5 V versorgt und erfasst radial etwa 4 m. Gateways von Philips, IKEA und Fritzbox werden laut Handbuch nicht unterstützt. [Zigbe
- [Sonoff: SNZB-06P – Handbuch](https://help.sonoff.tech/docs/snzb-06p/)
- [Zigbee2MQTT: SONOFF SNZB-06P](https://www.zigbee2mqtt.io/devices/SNZB-06P.html)
- 海外通販のモジュールやESP32ボードを日本で使う場合は、先に技適マークを確認してください。マークのない無線機は、使うと電波法違反となるおそれがあります（[近畿総合通信局の案内](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)、2026年12月18日確認）。
- 海外から取り寄せたレーダーセンサーやモジュールは日本で使えますか？
- 使う前に技適マーク（技術基準適合証明）を確認してください。総務省の[近畿総合通信局の案内](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)は、外国規格の無線機を国内で使うと電波法違反となるおそれがあるとしています（2026年12月18日確認）。海外ストアで買うレーダーセンサーのほか、自作に使うレーダーモジュールやESP32ボードも電波を出すため、型番ごとに確認が必要です。この記事で紹介した製品の技適取得状況は確認していません。一般的な情報であり、法的な助言ではありません。
- 日本の販売店で買える電池式のミリ波人感センサーはありますか？
- 選択肢の一つがSwitchBot 人感センサーProです。[SwitchBotの発表](https://prtimes.jp/main/html/rd/p/000000132.000057002.html)によると、PIRと60GHzミリ波レーダーを搭載し、単4電池2本で約2年（1日約10回、1回30分の反応を想定した目安）、検知範囲は動いている人で最大約8m、静止している人で約5mです。2025年10月31日の発売時の公式価格は4,980円（税込）でした。[Home AssistantのSwitchBot連携](https://www.home-assistant.io/integratio
- [近畿総合通信局：外国製無線機と技適マーク](https://www.soumu.go.jp/soutsu/kinki/kankyou/guide/gaikoku.html)
- [SwitchBot：人感センサーPro発売の発表](https://prtimes.jp/main/html/rd/p/000000132.000057002.html)
- [Home Assistant: SwitchBot Bluetooth連携](https://www.home-assistant.io/integrations/switchbot/)
- 모듈이나 ESP32 보드를 해외직구한다면 전파인증(KC) 면제는 개인 사용 목적의 1대 기준이며, 제품별로 적용됩니다([국립전파연구원 면제 안내](https://www.rra.go.kr/ko/popup/popup_100430.jsp), [중고판매 안내](https://www.rra.go.kr/ko/notice/noticeList_view.do?nb_seq=4992&nb_type=0), 2026년 12월 18일 확인).
- 국립전파연구원의 [적합성평가 면제 안내](https://www.rra.go.kr/ko/popup/popup_100430.jsp)에 따르면 개인이 사용할 목적으로 반입하는 기자재는 1대가 면제 대상이며, 반입일로부터 1년 이내에 판매하는 경우는 제외됩니다. [연구원의 중고판매 안내](https://www.rra.go.kr/ko/notice/noticeList_view.do?nb_seq=4992&nb_type=0)는 이 1대를 제품별로 적용한다고 설명합니다. 따라서 여러 방에 달려고 같은 모듈이나 센서를 여러 개 들여오면 면제 범위를 
- [국립전파연구원: 적합성평가 면제 세부범위](https://www.rra.go.kr/ko/popup/popup_100430.jsp)
- [국립전파연구원: 해외직구 제품 중고판매 안내](https://www.rra.go.kr/ko/notice/noticeList_view.do?nb_seq=4992&nb_type=0)
