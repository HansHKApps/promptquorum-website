
## 2026-12-18 (vs f7ca459f6)
- PicoClaw Review: Open-Source Agent for Local AI on Small Devices
- PicoClaw Review: Agent for Local AI, Android APK, Ollama
- PicoClaw is a free, MIT-licensed personal AI agent written in Go by the hardware company Sipeed. It is meant to run on low-cost Linux boards, old Android phones and ordinary desktops, and it forwards your requests to a language model you choose: a cloud provider, or your own Ollama or vLLM server. T
- PicoClaw review: free MIT-licensed Go agent for local AI with Ollama or vLLM, or cloud models. Android APK, setup, security reports, maintenance status.
- PicoClaw review: a small open-source agent from Sipeed that connects chat apps to your own local AI server (Ollama or vLLM) or a cloud model. What the sources confirm and what they do not.
- ⚠️ **No main-branch update since 19 August 2026: PicoClaw may be unmaintained, so check before relying on it.** It is a free, MIT-licensed AI agent from Sipeed that sends requests to a cloud model or your own local AI server (Ollama, vLLM).
- Get It: Download and GitHub
- Maintenance: version 0.3.1 (3 July 2026) is the latest stable release, and the main branch was last updated on 19 August 2026, more than three months ago. Community pull requests were still being opened in December 2026.
- This review is based on picoclaw.io, the GitHub repository and the documentation site, checked on 18 December 2026. PromptQuorum has not installed, run or benchmarked PicoClaw, so speed, memory use and answer quality are not assessed.
- Get It: Download and GitHub
- PicoClaw on Android: APK or Termux
- **There are two documented routes: the APK for an app with a browser-based interface, or the terminal program inside Termux.**
- **APK.** Download it from [picoclaw.io/download](https://picoclaw.io/download), install it, open the app and tap \"Start Service\"; the documentation says the WebUI then runs on port 18800 on the phone itself.
- **Termux.** The [Termux guide](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md) covers ARM64 phones, starts the Linux build through termux-chroot and advises turning off battery optimisation so it keeps running after the screen locks.
- **Known issues.** The [Android page](https://docs.picoclaw.io/docs/installation/android) warns that an outdated system WebView can break the configuration page and that some HiSilicon devices may have compatibility problems.
- **Free web search.** DuckDuckGo works without an API key, per the README.
- **Skills.** Add-on capabilities defined in SKILL.md files can be installed from ClawHub, per the README; read a skill before you install it.
- **The US National Vulnerability Database lists more than a dozen PicoClaw entries published between April and July 2026 for version 0.2.9 and earlier; this review has not checked which are fixed in 0.3.1.**
- **Reported flaws** include command injection in the web launcher ([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987), up to 0.2.4), server-side request forgery in the web fetch tool ([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317), up to 0.2.9) and improper access cont
- **Command filter.** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) is recorded for version 0.1.2 and earlier, but an [open pull request](https://github.com/sipeed/picoclaw/pull/3500) dated 14 December 2026 says the filter on the command tool can still be bypassed in the current co
- **Workspace limit.** By default, file and command access is restricted to the agent's workspace folder, per the [configuration guide](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md); leave that setting on.
- **Chat access.** Put your own user ID into each channel's allow_from list; in the current code an empty list lets anyone who can message the bot use it.
- **Network access.** Keep the WebUI on the device itself unless you need more: the launcher's -public flag and the Android app's Public Mode open it to your network.
- CVE entries are third-party records. PromptQuorum has not reproduced any of them.
- How is PicoClaw different from OpenClaw?
- PicoClaw is written in Go and OpenClaw in TypeScript. Sipeed says PicoClaw needs far less memory, but its README and website give different figures for OpenClaw (over 1 GB and over 100 MB), and neither was measured here.
- Does PicoClaw work without an internet connection?
- Not fully. With Ollama on your own network the model requests stay local, but chat services such as Telegram and web search need the internet, and the website lists a connection for model access among the requirements.
- PicoClaw is an MIT-licensed way to put a small AI agent on cheap boards, old phones and desktops and connect it to your own Ollama or vLLM server or a cloud model. Against that, the maker itself calls it early-stage, data handling is described only in a short FAQ answer, and PromptQuorum has not tes
- [PicoClaw website](https://picoclaw.io) — product overview, FAQ, hardware figures and footer links, checked 18 December 2026.
- [PicoClaw download page](https://picoclaw.io/download) — download sources and the onboarding command, checked 18 December 2026.
- [PicoClaw on GitHub](https://github.com/sipeed/picoclaw) — README, MIT licence, security notice and commit history, checked 18 December 2026.
- [PicoClaw releases](https://github.com/sipeed/picoclaw/releases) — version 0.3.1 of 3 July 2026 and its file list, checked 18 December 2026.
- [PicoClaw documentation](https://docs.picoclaw.io) — chat channels, Android installation and configuration guides, checked 18 December 2026.
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — the CVE records named above, checked 18 December 2026.
- [Pull request 3500](https://github.com/sipeed/picoclaw/pull/3500) — report that the command filter can still be bypassed, open when checked on 18 December 2026.
- PicoClaw Review: Open-Source Agent for Local AI on Small Devices
- PicoClaw review: free MIT-licensed Go agent for local AI with Ollama or vLLM, or cloud models. Android APK, setup, security reports, maintenance status.
- PicoClaw-Rezension: Open-Source-Agent für lokale KI auf kleinen Geräten
- PicoClaw-Rezension: Agent für lokale KI, Android-APK
- PicoClaw ist ein kostenloser, MIT-lizenzierter persönlicher KI-Agent, den das Hardwareunternehmen Sipeed in Go geschrieben hat. Er soll auf günstigen Linux-Boards, alten Android-Smartphones und normalen Desktop-Rechnern laufen und leitet Ihre Anfragen an ein Sprachmodell Ihrer Wahl weiter: einen Clo
- PicoClaw-Rezension: kostenloser Go-Agent für lokale KI mit Ollama oder vLLM, auch mit Cloud-Modellen. Android-APK, Einrichtung, Sicherheit und Pflegestand.
- PicoClaw-Rezension: ein kleiner Open-Source-Agent von Sipeed, der Chat-Apps mit Ihrem eigenen Server für lokale KI (Ollama oder vLLM) oder einem Cloud-Modell verbindet. Was die Quellen bestätigen und was nicht.
- ⚠️ **Kein Update im Hauptzweig seit dem 19. August 2026: PicoClaw wird möglicherweise nicht mehr gepflegt, prüfen Sie das vorher.** Der kostenlose KI-Agent von Sipeed (MIT) leitet Anfragen an ein Cloud-Modell oder Ihren eigenen Server für lokale KI (Ollama, vLLM).
- Bezugsquelle: Download und GitHub
- Pflege: Version 0.3.1 (3. Juli 2026) ist das neueste stabile Release, und der Hauptzweig wurde zuletzt am 19. August 2026 aktualisiert, also vor mehr als drei Monaten. Pull Requests aus der Community wurden im Dezember 2026 noch eröffnet.
- Diese Rezension stützt sich auf picoclaw.io, das GitHub-Repository und die Dokumentationsseite, geprüft am 18. Dezember 2026. PromptQuorum hat PicoClaw weder installiert noch ausgeführt oder gemessen; Geschwindigkeit, Speicherbedarf und Antwortqualität werden daher nicht bewertet.
- Bezugsquelle: Download und GitHub
- PicoClaw auf Android: APK oder Termux
- **Es gibt zwei dokumentierte Wege: die APK für eine App mit Browser-Oberfläche oder das Terminalprogramm in Termux.**
- **APK.** Laden Sie sie von [picoclaw.io/download](https://picoclaw.io/download), installieren Sie sie, öffnen Sie die App und tippen Sie auf „Start Service“; laut Dokumentation läuft die WebUI dann auf Port 18800 direkt auf dem Smartphone.
- **Termux.** Die [Termux-Anleitung](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md) gilt für ARM64-Smartphones, startet den Linux-Build über termux-chroot und rät, die Akkuoptimierung abzuschalten, damit er bei gesperrtem Bildschirm weiterläuft.
- **Bekannte Probleme.** Die [Android-Seite](https://docs.picoclaw.io/docs/installation/android) warnt, dass ein veraltetes System-WebView die Konfigurationsseite stören kann und manche HiSilicon-Geräte Kompatibilitätsprobleme haben können.
- **Kostenlose Websuche.** DuckDuckGo funktioniert laut README ohne API-Schlüssel.
- **Skills.** Zusatzfähigkeiten aus SKILL.md-Dateien lassen sich laut README über ClawHub installieren; lesen Sie einen Skill, bevor Sie ihn installieren.
- Bekannte Sicherheitsmeldungen
- **Die US National Vulnerability Database führt mehr als ein Dutzend PicoClaw-Einträge, die zwischen April und Juli 2026 für Version 0.2.9 und älter veröffentlicht wurden; welche in 0.3.1 behoben sind, wurde für diese Rezension nicht geprüft.**
- **Gemeldete Schwachstellen** sind unter anderem Command Injection im Web-Launcher ([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987), bis 0.2.4), Server-Side Request Forgery im Web-Fetch-Werkzeug ([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317), bis 0.2.9) und fehlerh
- **Befehlsfilter.** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) ist für Version 0.1.2 und älter erfasst, doch ein [offener Pull Request](https://github.com/sipeed/picoclaw/pull/3500) vom 14. Dezember 2026 gibt an, dass sich der Filter des Befehlswerkzeugs im aktuellen Code weite
- **Arbeitsbereich.** Datei- und Befehlszugriffe sind laut [Konfigurationsanleitung](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md) standardmäßig auf den Arbeitsordner des Agenten beschränkt; lassen Sie diese Einstellung aktiv.
- **Chat-Zugriff.** Tragen Sie in die Liste allow_from jedes Kanals Ihre eigene Nutzer-ID ein; im aktuellen Code darf bei leerer Liste jeder, der dem Bot schreiben kann, ihn nutzen.
- **Netzwerkzugriff.** Belassen Sie die WebUI auf dem Gerät selbst, wenn Sie nicht mehr brauchen: Die Launcher-Option -public und der Public Mode der Android-App öffnen sie für Ihr Netzwerk.
- CVE-Einträge sind Angaben Dritter. PromptQuorum hat keinen davon nachgestellt.
- Worin unterscheidet sich PicoClaw von OpenClaw?
- PicoClaw ist in Go geschrieben, OpenClaw in TypeScript. Laut Sipeed braucht PicoClaw viel weniger Speicher, doch README und Website nennen für OpenClaw unterschiedliche Werte (über 1 GB und über 100 MB); keiner wurde hier gemessen.
- Funktioniert PicoClaw ohne Internetverbindung?
- Nicht vollständig. Mit Ollama im eigenen Netz bleiben die Modellanfragen lokal, aber Chat-Dienste wie Telegram und die Websuche brauchen das Internet, und die Website nennt eine Verbindung für den Modellzugriff unter den Anforderungen.
- PicoClaw ist ein MIT-lizenzierter Weg, einen kleinen KI-Agenten auf günstigen Boards, alten Smartphones und Desktops zu betreiben und mit Ihrem eigenen Ollama- oder vLLM-Server oder einem Cloud-Modell zu verbinden. Dagegen nennt der Hersteller es selbst Software im frühen Stadium, die Datenverarbeit
- [PicoClaw-Website](https://picoclaw.io) — Produktübersicht, FAQ, Hardwareangaben und Fußzeilenlinks, geprüft am 18. Dezember 2026.
- [PicoClaw-Download-Seite](https://picoclaw.io/download) — Bezugsquellen und Onboarding-Befehl, geprüft am 18. Dezember 2026.
- [PicoClaw auf GitHub](https://github.com/sipeed/picoclaw) — README, MIT-Lizenz, Sicherheitshinweis und Commit-Verlauf, geprüft am 18. Dezember 2026.
- [PicoClaw-Releases](https://github.com/sipeed/picoclaw/releases) — Version 0.3.1 vom 3. Juli 2026 und ihre Dateiliste, geprüft am 18. Dezember 2026.
- [PicoClaw-Dokumentation](https://docs.picoclaw.io) — Chat-Kanäle, Android-Installation und Konfigurationsanleitungen, geprüft am 18. Dezember 2026.
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — die oben genannten CVE-Einträge, geprüft am 18. Dezember 2026.
- [Pull Request 3500](https://github.com/sipeed/picoclaw/pull/3500) — Meldung, dass sich der Befehlsfilter weiterhin umgehen lässt, bei der Prüfung am 18. Dezember 2026 offen.
- Reseña de PicoClaw: agente de código abierto para IA local en dispositivos pequeños
- Reseña de PicoClaw: agente para IA local con Ollama
- PicoClaw es un agente de IA personal gratuito, con licencia MIT, escrito en Go por la empresa de hardware Sipeed. Está pensado para funcionar en placas Linux económicas, móviles Android antiguos y ordenadores de escritorio normales, y envía tus peticiones a un modelo de lenguaje que tú eliges: un pr
- Reseña de PicoClaw: agente gratuito en Go para IA local con Ollama o vLLM, o modelos en la nube. APK de Android, instalación, seguridad y mantenimiento.
- Reseña de PicoClaw: un pequeño agente de código abierto de Sipeed que conecta apps de chat con tu propio servidor de IA local (Ollama o vLLM) o con un modelo en la nube. Qué confirman las fuentes y qué no.
- ⚠️ **Sin cambios en la rama principal desde el 19 de agosto de 2026: PicoClaw puede estar sin mantenimiento, compruébalo antes de confiar en él.** Es un agente de IA gratuito (MIT) de Sipeed que envía peticiones a la nube o a tu propio servidor de IA local (Ollama, vLLM).
- Cómo conseguirla: descarga y GitHub
- Mantenimiento: la versión 0.3.1 (3 de julio de 2026) es la última estable y la rama principal se actualizó por última vez el 19 de agosto de 2026, hace más de tres meses. En diciembre de 2026 la comunidad seguía abriendo pull requests.
- Esta reseña se basa en picoclaw.io, el repositorio de GitHub y el sitio de documentación, comprobados el 18 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido PicoClaw, así que no se evalúan la velocidad, el uso de memoria ni la calidad de las respuestas.
- Cómo conseguirla: descarga y GitHub
- PicoClaw en Android: APK o Termux
- **Hay dos vías documentadas: la APK, para una app con interfaz en el navegador, o el programa de terminal dentro de Termux.**
- **APK.** Descárgala de [picoclaw.io/download](https://picoclaw.io/download), instálala, abre la app y toca «Start Service»; según la documentación, la WebUI queda en el puerto 18800 del propio móvil.
- **Termux.** La [guía de Termux](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md) cubre móviles ARM64, arranca la versión de Linux con termux-chroot y aconseja desactivar la optimización de batería para que siga funcionando con la pantalla bloqueada.
- **Problemas conocidos.** La [página de Android](https://docs.picoclaw.io/docs/installation/android) advierte de que un WebView del sistema desactualizado puede estropear la página de configuración y de que algunos dispositivos HiSilicon pueden tener problemas de compatibilidad.
- **Búsqueda web gratuita.** Según el README, DuckDuckGo funciona sin clave de API.
- **Skills.** Según el README, se pueden instalar desde ClawHub capacidades adicionales definidas en archivos SKILL.md; lee cada skill antes de instalarla.
- Avisos de seguridad conocidos
- **La National Vulnerability Database de EE. UU. recoge más de una docena de entradas sobre PicoClaw publicadas entre abril y julio de 2026 para la versión 0.2.9 y anteriores; para esta reseña no se ha comprobado cuáles están corregidas en la 0.3.1.**
- **Fallos comunicados:** entre ellos, inyección de comandos en el lanzador web ([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987), hasta 0.2.4), falsificación de peticiones del lado del servidor en la herramienta de descarga web ([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-202
- **Filtro de comandos.** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) figura para la versión 0.1.2 y anteriores, pero un [pull request abierto](https://github.com/sipeed/picoclaw/pull/3500) del 14 de diciembre de 2026 afirma que el filtro de la herramienta de comandos aún puede s
- **Límite al espacio de trabajo.** Según la [guía de configuración](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md), de forma predeterminada el acceso a archivos y comandos se limita a la carpeta de trabajo del agente; deja ese ajuste activado.
- **Acceso al chat.** Pon tu propio ID de usuario en la lista allow_from de cada canal; en el código actual, una lista vacía permite que lo use cualquiera que pueda escribir al bot.
- **Acceso desde la red.** Deja la WebUI solo en el propio dispositivo si no necesitas más: la opción -public del lanzador y el Public Mode de la app de Android la abren a tu red.
- Las entradas CVE son registros de terceros. PromptQuorum no ha reproducido ninguna.
- ¿En qué se diferencia PicoClaw de OpenClaw?
- PicoClaw está escrito en Go y OpenClaw en TypeScript. Sipeed afirma que PicoClaw necesita mucha menos memoria, pero su README y su web dan cifras distintas para OpenClaw (más de 1 GB y más de 100 MB), y aquí no se midió ninguna.
- ¿Funciona PicoClaw sin conexión a internet?
- No del todo. Con Ollama en tu propia red, las peticiones al modelo se quedan en local, pero servicios de chat como Telegram y la búsqueda web necesitan internet, y la web incluye entre los requisitos una conexión para acceder al modelo.
- PicoClaw es una forma, con licencia MIT, de poner un pequeño agente de IA en placas baratas, móviles antiguos y ordenadores, y conectarlo a tu propio servidor Ollama o vLLM o a un modelo en la nube. En contra, el propio creador lo describe como software en fase temprana, el tratamiento de datos solo
- [Sitio web de PicoClaw](https://picoclaw.io) — resumen del producto, preguntas frecuentes, cifras de hardware y enlaces del pie, comprobado el 18 de diciembre de 2026.
- [Página de descargas de PicoClaw](https://picoclaw.io/download) — fuentes de descarga y comando de onboarding, comprobada el 18 de diciembre de 2026.
- [PicoClaw en GitHub](https://github.com/sipeed/picoclaw) — README, licencia MIT, aviso de seguridad e historial de commits, comprobado el 18 de diciembre de 2026.
- [Versiones de PicoClaw](https://github.com/sipeed/picoclaw/releases) — versión 0.3.1 del 3 de julio de 2026 y su lista de archivos, comprobado el 18 de diciembre de 2026.
- [Documentación de PicoClaw](https://docs.picoclaw.io) — canales de chat, instalación en Android y guías de configuración, comprobada el 18 de diciembre de 2026.
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — las entradas CVE citadas arriba, comprobado el 18 de diciembre de 2026.
- [Pull request 3500](https://github.com/sipeed/picoclaw/pull/3500) — aviso de que el filtro de comandos aún puede saltarse, abierto al comprobarlo el 18 de diciembre de 2026.
- PicoClaw, avis : agent open source pour l’IA locale sur petits appareils
- PicoClaw, avis : agent open source pour l’IA locale
- PicoClaw est un agent IA personnel gratuit, sous licence MIT, écrit en Go par l’entreprise de matériel Sipeed. Il est conçu pour tourner sur des cartes Linux bon marché, de vieux téléphones Android et des ordinateurs de bureau ordinaires, et il transmet vos requêtes à un modèle de langage de votre c
- PicoClaw, notre avis : agent gratuit en Go pour l’IA locale avec Ollama ou vLLM, ou des modèles cloud. APK Android, installation, sécurité, maintenance.
- PicoClaw, notre avis : un petit agent open source de Sipeed qui relie des applications de chat à votre propre serveur d’IA locale (Ollama ou vLLM) ou à un modèle cloud. Ce que les sources confirment ou non.
- ⚠️ **Aucune mise à jour de la branche principale depuis le 19 août 2026 : PicoClaw n’est peut-être plus maintenu, vérifiez avant de vous y fier.** Cet agent IA gratuit (MIT) de Sipeed envoie vos requêtes au cloud ou à votre serveur d’IA locale (Ollama, vLLM).
- Où l’obtenir : téléchargement et GitHub
- Maintenance : la version 0.3.1 (3 juillet 2026) est la dernière version stable, et la branche principale a été mise à jour pour la dernière fois le 19 août 2026, il y a plus de trois mois. Des pull requests de la communauté étaient encore ouvertes en décembre 2026.
- Cet avis s’appuie sur picoclaw.io, le dépôt GitHub et le site de documentation, consultés le 18 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré PicoClaw : la vitesse, la consommation de mémoire et la qualité des réponses ne sont donc pas évaluées.
- Où l’obtenir : téléchargement et GitHub
- PicoClaw sur Android : APK ou Termux
- **Deux voies sont documentées : l’APK, pour une application avec interface dans le navigateur, ou le programme en terminal dans Termux.**
- **APK.** Téléchargez-le sur [picoclaw.io/download](https://picoclaw.io/download), installez-le, ouvrez l’application et touchez « Start Service » ; selon la documentation, la WebUI fonctionne alors sur le port 18800 du téléphone lui-même.
- **Termux.** Le [guide Termux](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md) concerne les téléphones ARM64, lance la version Linux via termux-chroot et conseille de désactiver l’optimisation de la batterie pour qu’il continue après le verrouillage de l’écran.
- **Problèmes connus.** La [page Android](https://docs.picoclaw.io/docs/installation/android) avertit qu’un WebView système obsolète peut perturber la page de configuration et que certains appareils HiSilicon peuvent poser des problèmes de compatibilité.
- **Recherche web gratuite.** Selon le README, DuckDuckGo fonctionne sans clé d’API.
- **Skills.** Selon le README, des capacités supplémentaires définies dans des fichiers SKILL.md s’installent depuis ClawHub ; lisez une skill avant de l’installer.
- Signalements de sécurité connus
- **La National Vulnerability Database américaine recense plus d’une douzaine d’entrées PicoClaw publiées entre avril et juillet 2026 pour la version 0.2.9 et les précédentes ; les correctifs présents dans la 0.3.1 n’ont pas été vérifiés pour cet avis.**
- **Failles signalées :** notamment une injection de commandes dans le lanceur web ([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987), jusqu’à 0.2.4), une falsification de requêtes côté serveur dans l’outil de récupération web ([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-1
- **Filtre de commandes.** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) est enregistrée pour la version 0.1.2 et les précédentes, mais une [pull request ouverte](https://github.com/sipeed/picoclaw/pull/3500) datée du 14 décembre 2026 indique que le filtre de l’outil de commandes p
- **Limite à l’espace de travail.** Selon le [guide de configuration](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md), l’accès aux fichiers et aux commandes est par défaut limité au dossier de travail de l’agent ; laissez ce réglage activé.
- **Accès par le chat.** Inscrivez votre propre identifiant dans la liste allow_from de chaque canal ; dans le code actuel, une liste vide permet à toute personne pouvant écrire au bot de l’utiliser.
- **Accès réseau.** Gardez la WebUI sur l’appareil seul si vous n’avez pas besoin de plus : l’option -public du lanceur et le Public Mode de l’application Android l’ouvrent à votre réseau.
- Les entrées CVE sont des signalements de tiers. PromptQuorum n’en a reproduit aucune.
- En quoi PicoClaw diffère-t-il d’OpenClaw ?
- PicoClaw est écrit en Go et OpenClaw en TypeScript. Sipeed affirme que PicoClaw demande beaucoup moins de mémoire, mais son README et son site donnent des chiffres différents pour OpenClaw (plus de 1 Go et plus de 100 Mo), et aucun n’a été mesuré ici.
- PicoClaw fonctionne-t-il sans connexion internet ?
- Pas entièrement. Avec Ollama sur votre réseau, les requêtes au modèle restent locales, mais les messageries comme Telegram et la recherche web nécessitent internet, et le site cite parmi les prérequis une connexion pour accéder au modèle.
- PicoClaw est un moyen sous licence MIT de placer un petit agent IA sur des cartes bon marché, de vieux téléphones et des ordinateurs, puis de le relier à votre serveur Ollama ou vLLM ou à un modèle cloud. En contrepartie, l’éditeur lui-même parle d’un stade précoce, le traitement des données n’est d
- [Site de PicoClaw](https://picoclaw.io) — présentation du produit, FAQ, chiffres matériels et liens de pied de page, consulté le 18 décembre 2026.
- [Page de téléchargement de PicoClaw](https://picoclaw.io/download) — sources de téléchargement et commande d’onboarding, consultée le 18 décembre 2026.
- [PicoClaw sur GitHub](https://github.com/sipeed/picoclaw) — README, licence MIT, avis de sécurité et historique des commits, consulté le 18 décembre 2026.
- [Versions de PicoClaw](https://github.com/sipeed/picoclaw/releases) — version 0.3.1 du 3 juillet 2026 et sa liste de fichiers, consulté le 18 décembre 2026.
- [Documentation de PicoClaw](https://docs.picoclaw.io) — canaux de chat, installation Android et guides de configuration, consultée le 18 décembre 2026.
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — les entrées CVE citées ci-dessus, consulté le 18 décembre 2026.
- [Pull request 3500](https://github.com/sipeed/picoclaw/pull/3500) — signalement d’un contournement encore possible du filtre de commandes, ouverte lors de la consultation le 18 décembre 2026.
- PicoClawレビュー：小型デバイスのローカルAI向けオープンソースエージェント
- PicoClawレビュー：ローカルAI向けGo製エージェント
- PicoClawは、ハードウェア企業Sipeedが Go 言語で開発した、無料のMITライセンスの個人用AIエージェントです。低価格のLinuxボード、古いAndroidスマートフォン、一般的なデスクトップPCで動作するよう作られており、リクエストを自分で選んだ言語モデル（クラウドプロバイダー、または自分のOllamaやvLLMサーバー）に転送します。このレビューは、[picoclaw.io](https://picoclaw.io)、[GitHubリポジトリ](https://github.com/sipeed/picoclaw)、プロジェクトのドキュメントに基づいており、2026年12月1
- PicoClawレビュー：OllamaやvLLMのローカルAIにもクラウドにも接続できる、Go製の無料エージェント。Android版APK、導入方法、セキュリティ報告、保守状況をまとめます。
- PicoClawレビュー：チャットアプリを自分のローカルAIサーバー（OllamaやvLLM）やクラウドモデルにつなぐ、Sipeedの小型オープンソースエージェント。情報源で確認できた点とできない点。
- ⚠️ **2026年8月19日以降、メインブランチに更新がありません。PicoClawは保守されていない可能性があるため、利用前に確認してください。** Sipeed製の無料（MIT）AIエージェントで、リクエストをクラウドか自分のローカルAIサーバー（Ollama、vLLM）に送ります。
- 保守状況：最新の安定版は0.3.1（2026年7月3日）で、メインブランチの最終更新は2026年8月19日と、3か月以上前です。2026年12月にもコミュニティからのプルリクエストは作成されています。
- このレビューは、picoclaw.io、GitHubリポジトリ、ドキュメントサイトに基づき、2026年12月18日に確認しました。PromptQuorumはPicoClawをインストールも実行も計測もしていないため、速度、メモリ使用量、回答品質は評価していません。
- AndroidでのPicoClaw：APKとTermux
- **公式に案内されている方法は2つです。ブラウザ画面を使うアプリのAPKか、Termux内のターミナル版です。**
- **APK。** [picoclaw.io/download](https://picoclaw.io/download)からダウンロードしてインストールし、アプリを開いて「Start Service」をタップします。ドキュメントによれば、WebUIはスマートフォン本体のポート18800で動きます。
- **Termux。** [Termuxガイド](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md)はARM64端末が対象で、termux-chrootでLinux版を起動し、画面ロック後も動き続けるようバッテリー最適化を無効にすることを勧めています。
- **既知の問題。** [Androidのページ](https://docs.picoclaw.io/docs/installation/android)は、古いシステムWebViewでは設定画面が正しく動かない場合があること、一部のHiSilicon搭載端末で互換性の問題が起こりうることを挙げています。
- **無料のWeb検索。** READMEによれば、DuckDuckGoはAPIキーなしで使えます。
- **スキル。** READMEによれば、SKILL.mdファイルで定義された追加機能をClawHubからインストールできます。インストール前に内容を確認してください。
- **米国のNational Vulnerability Databaseには、バージョン0.2.9以前を対象に2026年4月から7月に公開されたPicoClawの項目が十数件以上あります。0.3.1でどれが修正されたかは、このレビューでは確認していません。**
- **報告された欠陥**には、Webランチャーのコマンドインジェクション（[CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987)、0.2.4以前）、Web取得ツールのサーバーサイドリクエストフォージェリ（[CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317)、0.2.9以前）、ランチャーの不適切なアクセス制御（[CVE-2026-15319](https://nvd.nist.gov/vuln/detail/CVE-2026-15319)、0.2.9
- **コマンドフィルター。** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045)はバージョン0.1.2以前として登録されていますが、2026年12月14日付の[未マージのプルリクエスト](https://github.com/sipeed/picoclaw/pull/3500)は、現在のコードでもコマンド実行ツールのフィルターを回避できると述べています。
- **作業領域の制限。** [設定ガイド](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md)によれば、ファイルとコマンドのアクセスは初期設定でエージェントの作業フォルダー内に限定されます。この設定は有効のままにしてください。
- **チャットからの利用。** 各チャンネルのallow_fromに自分のユーザーIDを入れてください。現在のコードでは、リストが空だとボットにメッセージを送れる人は誰でも使えます。
- **ネットワーク公開。** 必要がなければWebUIは端末内だけで使ってください。ランチャーの-publicオプションやAndroidアプリのPublic Modeは、ネットワークに公開します。
- CVEの項目は第三者による記録です。PromptQuorumはいずれも再現していません。
- PicoClawはOpenClawとどう違いますか？
- PicoClawはGo、OpenClawはTypeScriptで書かれています。SipeedはPicoClawのほうがはるかに少ないメモリで動くとしていますが、OpenClawの数値はREADME（1GB超）と公式サイト（100MB超）で異なり、ここではどちらも計測していません。
- PicoClawはインターネット接続なしで使えますか？
- 完全には使えません。自分のネットワーク内のOllamaならモデルへのリクエストはローカルに留まりますが、Telegramなどのチャットサービスやウェブ検索にはインターネットが必要で、公式サイトもモデルへの接続回線を要件に挙げています。
- PicoClawは、MITライセンスで小さなAIエージェントを安価なボード、古いスマートフォン、パソコンに置き、自分のOllamaやvLLMサーバーまたはクラウドモデルにつなぐ手段です。一方で、開発元自身が初期段階と述べており、データの扱いは短いFAQの回答にしか書かれておらず、PromptQuorumは速度、メモリ使用量、Androidでの動作を試していません。余っているハードウェアで試せる愛好家向きで、プロジェクトが準備完了と述べるまでは、信頼性や安全性が求められる用途には使わないでください。利用前に、保守状況と上記のセキュリティ報告を確認してください。
- [PicoClaw公式サイト](https://picoclaw.io) — 製品概要、FAQ、ハードウェアの数値、フッターのリンク。2026年12月18日確認。
- [PicoClawのダウンロードページ](https://picoclaw.io/download) — ダウンロード元とオンボーディングのコマンド。2026年12月18日確認。
- [GitHubのPicoClaw](https://github.com/sipeed/picoclaw) — README、MITライセンス、セキュリティに関する注意、コミット履歴。2026年12月18日確認。
- [PicoClawのリリース](https://github.com/sipeed/picoclaw/releases) — 2026年7月3日のバージョン0.3.1とファイル一覧。2026年12月18日確認。
- [PicoClawのドキュメント](https://docs.picoclaw.io) — チャットチャンネル、Androidへのインストール、設定ガイド。2026年12月18日確認。
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — 上記のCVE項目。2026年12月18日確認。
- [プルリクエスト3500](https://github.com/sipeed/picoclaw/pull/3500) — コマンドフィルターがまだ回避できるという報告。2026年12月18日の確認時点で未マージ。
- Análise do PicoClaw: agente de código aberto para IA local em dispositivos pequenos
- Análise do PicoClaw: agente de IA local para Android
- O PicoClaw é um agente de IA pessoal gratuito, com licença MIT, escrito em Go pela empresa de hardware Sipeed. Ele foi feito para rodar em placas Linux baratas, celulares Android antigos e computadores comuns, e encaminha seus pedidos a um modelo de linguagem que você escolhe: um provedor na nuvem o
- Análise do PicoClaw: agente gratuito em Go para IA local com Ollama ou vLLM, ou modelos na nuvem. APK para Android, instalação, segurança e manutenção.
- Análise do PicoClaw: um pequeno agente de código aberto da Sipeed que liga apps de chat ao seu próprio servidor de IA local (Ollama ou vLLM) ou a um modelo na nuvem. O que as fontes confirmam e o que não.
- ⚠️ **Sem atualização na branch principal desde 19 de agosto de 2026: o PicoClaw pode estar sem manutenção, verifique antes de confiar nele.** É um agente de IA gratuito (MIT) da Sipeed que envia pedidos à nuvem ou ao seu servidor de IA local (Ollama, vLLM).
- Onde obter: download e GitHub
- Manutenção: a versão 0.3.1 (3 de julho de 2026) é a estável mais recente, e a branch principal foi atualizada pela última vez em 19 de agosto de 2026, há mais de três meses. Em dezembro de 2026 a comunidade ainda abria pull requests.
- Esta análise se baseia no picoclaw.io, no repositório do GitHub e no site de documentação, consultados em 18 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o PicoClaw, portanto velocidade, uso de memória e qualidade das respostas não são avaliados.
- Onde obter: download e GitHub
- PicoClaw no Android: APK ou Termux
- **Há dois caminhos documentados: o APK, para um app com interface no navegador, ou o programa de terminal dentro do Termux.**
- **APK.** Baixe em [picoclaw.io/download](https://picoclaw.io/download), instale, abra o app e toque em “Start Service”; segundo a documentação, a WebUI passa a rodar na porta 18800 do próprio celular.
- **Termux.** O [guia do Termux](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md) cobre celulares ARM64, inicia a versão Linux com termux-chroot e recomenda desativar a otimização de bateria para que continue rodando com a tela bloqueada.
- **Problemas conhecidos.** A [página sobre Android](https://docs.picoclaw.io/docs/installation/android) avisa que um WebView do sistema desatualizado pode quebrar a página de configuração e que alguns aparelhos HiSilicon podem ter problemas de compatibilidade.
- **Busca na web gratuita.** Segundo o README, o DuckDuckGo funciona sem chave de API.
- **Skills.** Segundo o README, é possível instalar pelo ClawHub recursos extras definidos em arquivos SKILL.md; leia a skill antes de instalar.
- Relatos de segurança conhecidos
- **A National Vulnerability Database dos EUA lista mais de uma dúzia de registros do PicoClaw publicados entre abril e julho de 2026 para a versão 0.2.9 e anteriores; para esta análise não se verificou quais foram corrigidos na 0.3.1.**
- **Falhas relatadas** incluem injeção de comandos no inicializador web ([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987), até 0.2.4), falsificação de requisições no lado do servidor na ferramenta de busca de páginas ([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317), at
- **Filtro de comandos.** O [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) está registrado para a versão 0.1.2 e anteriores, mas um [pull request aberto](https://github.com/sipeed/picoclaw/pull/3500) de 14 de dezembro de 2026 afirma que o filtro da ferramenta de comandos ainda pode 
- **Limite ao espaço de trabalho.** Segundo o [guia de configuração](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md), por padrão o acesso a arquivos e comandos fica restrito à pasta de trabalho do agente; mantenha essa opção ligada.
- **Acesso pelo chat.** Coloque o seu próprio ID de usuário na lista allow_from de cada canal; no código atual, uma lista vazia permite que qualquer pessoa que consiga escrever ao bot o use.
- **Acesso pela rede.** Mantenha a WebUI só no próprio aparelho se não precisar de mais: a opção -public do inicializador e o Public Mode do app Android a abrem para a sua rede.
- Os registros CVE são de terceiros. A PromptQuorum não reproduziu nenhum deles.
- Qual é a diferença entre PicoClaw e OpenClaw?
- O PicoClaw é escrito em Go e o OpenClaw em TypeScript. A Sipeed afirma que o PicoClaw precisa de muito menos memória, mas o README e o site dão números diferentes para o OpenClaw (mais de 1 GB e mais de 100 MB), e nenhum foi medido aqui.
- O PicoClaw funciona sem conexão com a internet?
- Não totalmente. Com o Ollama na sua própria rede, os pedidos ao modelo ficam locais, mas serviços de chat como o Telegram e a busca na web precisam de internet, e o site lista entre os requisitos uma conexão para acessar o modelo.
- O PicoClaw é um jeito, com licença MIT, de colocar um pequeno agente de IA em placas baratas, celulares antigos e computadores e ligá-lo ao seu próprio servidor Ollama ou vLLM ou a um modelo na nuvem. Em contrapartida, o próprio criador o descreve como software em fase inicial, o tratamento de dados
- [Site do PicoClaw](https://picoclaw.io) — visão geral do produto, FAQ, números de hardware e links do rodapé, consultado em 18 de dezembro de 2026.
- [Página de download do PicoClaw](https://picoclaw.io/download) — fontes de download e comando de onboarding, consultada em 18 de dezembro de 2026.
- [PicoClaw no GitHub](https://github.com/sipeed/picoclaw) — README, licença MIT, aviso de segurança e histórico de commits, consultado em 18 de dezembro de 2026.
- [Versões do PicoClaw](https://github.com/sipeed/picoclaw/releases) — versão 0.3.1 de 3 de julho de 2026 e sua lista de arquivos, consultado em 18 de dezembro de 2026.
- [Documentação do PicoClaw](https://docs.picoclaw.io) — canais de chat, instalação no Android e guias de configuração, consultada em 18 de dezembro de 2026.
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — os registros CVE citados acima, consultado em 18 de dezembro de 2026.
- [Pull request 3500](https://github.com/sipeed/picoclaw/pull/3500) — relato de que o filtro de comandos ainda pode ser contornado, aberto na consulta de 18 de dezembro de 2026.
- مراجعة PicoClaw: وكيل مفتوح المصدر للذكاء الاصطناعي المحلي على الأجهزة الصغيرة
- مراجعة PicoClaw: وكيل للذكاء الاصطناعي المحلي وAndroid
- PicoClaw وكيل ذكاء اصطناعي شخصي مجاني بترخيص MIT، كتبته شركة العتاد Sipeed بلغة Go. صُمّم للعمل على لوحات Linux منخفضة التكلفة وهواتف Android القديمة وأجهزة سطح المكتب العادية، ويمرّر طلباتك إلى نموذج لغوي تختاره: مزوّد سحابي أو خادم Ollama أو vLLM الخاص بك. تستند هذه المراجعة إلى [picoclaw.io](http
- مراجعة PicoClaw: وكيل مجاني بلغة Go للذكاء الاصطناعي المحلي عبر Ollama أو vLLM أو مع النماذج السحابية. ملف APK والإعداد وبلاغات الأمان وحالة الصيانة.
- مراجعة PicoClaw: وكيل صغير مفتوح المصدر من Sipeed يربط تطبيقات الدردشة بخادمك الخاص للذكاء الاصطناعي المحلي (Ollama أو vLLM) أو بنموذج سحابي. ما تؤكده المصادر وما لا تؤكده.
- ⚠️ **لا تحديث للفرع الرئيسي منذ 19 أغسطس 2026: قد يكون PicoClaw بلا صيانة، فتحقّق قبل الاعتماد عليه.** وهو وكيل ذكاء اصطناعي مجاني (MIT) من Sipeed يرسل الطلبات إلى نموذج سحابي أو إلى خادمك للذكاء الاصطناعي المحلي (Ollama أو vLLM).
- كيف تحصل عليه: التنزيل وGitHub
- الصيانة: الإصدار 0.3.1 (3 يوليو 2026) هو أحدث إصدار مستقر، وآخر تحديث للفرع الرئيسي كان في 19 أغسطس 2026، أي منذ أكثر من ثلاثة أشهر. وكان المجتمع لا يزال يفتح طلبات سحب (pull requests) في ديسمبر 2026.
- تستند هذه المراجعة إلى picoclaw.io ومستودع GitHub وموقع الوثائق، وقد روجعت في 18 ديسمبر 2026. لم تثبّت PromptQuorum أداة PicoClaw ولم تشغّلها ولم تقِس أداءها، لذلك لا تُقيَّم السرعة ولا استهلاك الذاكرة ولا جودة الإجابات.
- كيف تحصل عليه: التنزيل وGitHub
- PicoClaw على Android: ملف APK أو Termux
- **توثّق المصادر طريقتين: ملف APK لتطبيق بواجهة في المتصفح، أو برنامج الطرفية داخل Termux.**
- **APK.** نزّله من [picoclaw.io/download](https://picoclaw.io/download) وثبّته، ثم افتح التطبيق واضغط «Start Service»؛ ووفق الوثائق تعمل بعدها واجهة WebUI على المنفذ 18800 في الهاتف نفسه.
- **Termux.** يغطي [دليل Termux](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md) هواتف ARM64، ويشغّل نسخة Linux عبر termux-chroot، وينصح بإيقاف تحسين البطارية كي يستمر العمل بعد قفل الشاشة.
- **مشكلات معروفة.** تحذّر [صفحة Android](https://docs.picoclaw.io/docs/installation/android) من أن WebView قديمًا في النظام قد يعطّل صفحة الإعدادات، وأن بعض أجهزة HiSilicon قد تعاني مشكلات توافق.
- **بحث ويب مجاني.** وفق README، يعمل DuckDuckGo دون مفتاح API.
- **المهارات (Skills).** وفق README، يمكن تثبيت قدرات إضافية معرّفة في ملفات SKILL.md من ClawHub؛ اقرأ المهارة قبل تثبيتها.
- **تدرج قاعدة بيانات الثغرات الوطنية الأمريكية (NVD) أكثر من اثني عشر سجلًّا عن PicoClaw نُشرت بين أبريل ويوليو 2026 للإصدار 0.2.9 وما قبله؛ ولم يُتحقَّق في هذه المراجعة مما أُصلح منها في 0.3.1.**
- **من العيوب المبلَّغ عنها:** حقن الأوامر في مشغّل الويب ([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987)، حتى 0.2.4)، وتزوير الطلبات من جهة الخادم في أداة جلب صفحات الويب ([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317)، حتى 0.2.9)، وضعف التحكم في الوصول في المشغّل 
- **مرشّح الأوامر.** السجل [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) مقيَّد للإصدار 0.1.2 وما قبله، لكن [طلب سحب مفتوحًا](https://github.com/sipeed/picoclaw/pull/3500) مؤرّخًا في 14 ديسمبر 2026 يقول إن مرشّح أداة الأوامر لا يزال قابلًا للتجاوز في الشيفرة الحالية.
- **حدود مساحة العمل.** وفق [دليل الإعدادات](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md)، يقتصر الوصول إلى الملفات والأوامر افتراضيًا على مجلد عمل الوكيل؛ فأبقِ هذا الإعداد مفعّلًا.
- **الوصول عبر الدردشة.** أضف معرّف المستخدم الخاص بك إلى قائمة allow_from في كل قناة؛ ففي الشيفرة الحالية تتيح القائمة الفارغة استخدامه لكل من يستطيع مراسلة البوت.
- **الوصول عبر الشبكة.** أبقِ WebUI على الجهاز نفسه ما لم تحتج إلى أكثر: فالخيار -public في المشغّل ووضع Public Mode في تطبيق Android يفتحانها على شبكتك.
- سجلات CVE صادرة عن أطراف خارجية. ولم تُعِد PromptQuorum إنتاج أيٍّ منها.
- بمَ يختلف PicoClaw عن OpenClaw؟
- كُتب PicoClaw بلغة Go وكُتب OpenClaw بلغة TypeScript. تقول Sipeed إن PicoClaw يحتاج ذاكرة أقل بكثير، لكن ملف README والموقع يذكران رقمين مختلفين لـ OpenClaw (أكثر من 1 GB وأكثر من 100 MB)، ولم يُقَس أيٌّ منهما هنا.
- هل يعمل PicoClaw دون اتصال بالإنترنت؟
- ليس بالكامل. مع Ollama على شبكتك تبقى طلبات النموذج محلية، لكن خدمات الدردشة مثل Telegram والبحث على الويب تحتاج إلى الإنترنت، ويذكر الموقع اتصالًا للوصول إلى النموذج ضمن المتطلبات.
- يتيح PicoClaw، بترخيص MIT، وضع وكيل ذكاء اصطناعي صغير على لوحات رخيصة وهواتف قديمة وحواسيب وربطه بخادم Ollama أو vLLM الخاص بك أو بنموذج سحابي. في المقابل، تصفه الجهة المطوِّرة نفسها بأنه في مرحلة مبكرة، ولا تُوصَف معالجة البيانات إلا في إجابة قصيرة ضمن الأسئلة الشائعة، ولم تختبر PromptQuorum السرعة
- [موقع PicoClaw](https://picoclaw.io) — نظرة عامة على المنتج والأسئلة الشائعة وأرقام العتاد وروابط التذييل، روجع في 18 ديسمبر 2026.
- [صفحة تنزيل PicoClaw](https://picoclaw.io/download) — مصادر التنزيل وأمر الإعداد الأولي، روجعت في 18 ديسمبر 2026.
- [PicoClaw على GitHub](https://github.com/sipeed/picoclaw) — ملف README وترخيص MIT وتنبيه الأمان وسجل الإيداعات، روجع في 18 ديسمبر 2026.
- [إصدارات PicoClaw](https://github.com/sipeed/picoclaw/releases) — الإصدار 0.3.1 بتاريخ 3 يوليو 2026 وقائمة ملفاته، روجعت في 18 ديسمبر 2026.
- [وثائق PicoClaw](https://docs.picoclaw.io) — قنوات الدردشة والتثبيت على Android وأدلة الإعداد، روجعت في 18 ديسمبر 2026.
- [قاعدة بيانات الثغرات الوطنية](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — سجلات CVE المذكورة أعلاه، روجعت في 18 ديسمبر 2026.
- [طلب السحب 3500](https://github.com/sipeed/picoclaw/pull/3500) — بلاغ بأن مرشّح الأوامر لا يزال قابلًا للتجاوز، وكان مفتوحًا عند المراجعة في 18 ديسمبر 2026.
- PicoClaw 点评：适合小型设备本地 AI 的开源智能体
- PicoClaw 点评：本地 AI 开源智能体与安卓版
- PicoClaw 是硬件公司 Sipeed 用 Go 语言编写的免费个人 AI 智能体，采用 MIT 许可证。它面向低成本 Linux 开发板、旧 Android 手机和普通桌面电脑，会把你的请求转发给你选定的语言模型：云端服务商，或你自己的 Ollama、vLLM 服务器。本文基于 [picoclaw.io](https://picoclaw.io)、[GitHub 仓库](https://github.com/sipeed/picoclaw)和项目文档，核查于 2026 年 12 月 18 日；PromptQuorum 没有实际测试过 PicoClaw。
- PicoClaw 点评：用 Go 编写的免费开源智能体，可接入 Ollama 或 vLLM 的本地 AI，也可用云端模型。介绍安卓 APK、安装步骤、已公开的安全报告与维护现状。
- PicoClaw 点评：Sipeed 推出的小型开源智能体，把聊天应用接到你自己的本地 AI 服务器（Ollama 或 vLLM）或云端模型。哪些信息有资料证实，哪些没有。
- ⚠️ **主分支自 2026 年 8 月 19 日以来没有更新：PicoClaw 可能已停止维护，使用前请先确认。** 它是 Sipeed 推出的免费（MIT）AI 智能体，会把请求发给云端模型，或你自己的本地 AI 服务器（Ollama、vLLM）。
- 维护情况：最新稳定版为 0.3.1（2026 年 7 月 3 日），主分支最后一次更新是 2026 年 8 月 19 日，距今超过三个月。2026 年 12 月仍有社区提交新的拉取请求。
- 本文基于 picoclaw.io、GitHub 仓库和文档网站，核查于 2026 年 12 月 18 日。PromptQuorum 没有安装、运行或测评 PicoClaw，因此未评估其速度、内存占用和回答质量。
- 在 Android 上使用 PicoClaw：APK 或 Termux
- **官方记载了两种方式：安装带浏览器界面的 APK，或在 Termux 中运行终端程序。**
- **APK。** 从 [picoclaw.io/download](https://picoclaw.io/download) 下载并安装，打开应用后点按“Start Service”；据文档，WebUI 随后运行在手机本机的 18800 端口。
- **Termux。** [Termux 指南](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md)面向 ARM64 手机，通过 termux-chroot 启动 Linux 版本，并建议关闭电池优化，使其在锁屏后继续运行。
- **已知问题。** [Android 页面](https://docs.picoclaw.io/docs/installation/android)提醒：过旧的系统 WebView 可能导致配置页面异常，部分 HiSilicon 芯片设备可能存在兼容性问题。
- **免费网页搜索。** 据 README，DuckDuckGo 无需 API 密钥即可使用。
- **技能（Skills）。** 据 README，可从 ClawHub 安装由 SKILL.md 文件定义的扩展能力；安装前请先阅读其内容。
- **美国国家漏洞数据库（NVD）中有十多条 2026 年 4 月至 7 月发布的 PicoClaw 条目，涉及 0.2.9 及更早版本；本文未核查其中哪些已在 0.3.1 中修复。**
- **已报告的缺陷**包括：Web 启动器中的命令注入（[CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987)，0.2.4 及以下）、网页抓取工具中的服务器端请求伪造（[CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317)，0.2.9 及以下），以及启动器中的访问控制缺陷（[CVE-2026-15319](https://nvd.nist.gov/vuln/detail/CVE-2026-15319)，0.2.9 及以下）。
- **命令过滤器。** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) 记录的受影响版本为 0.1.2 及更早，但 2026 年 12 月 14 日的一个[尚未合并的拉取请求](https://github.com/sipeed/picoclaw/pull/3500)称，当前代码中命令执行工具的过滤器仍可被绕过。
- **工作区限制。** 据[配置指南](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md)，默认情况下文件和命令访问仅限于智能体的工作区文件夹；请保持该设置开启。
- **聊天访问。** 在每个渠道的 allow_from 列表中填入你自己的用户 ID；按当前代码，列表为空时，任何能给机器人发消息的人都可以使用它。
- **网络访问。** 若无必要，让 WebUI 只在本机使用：启动器的 -public 参数和 Android 应用的 Public Mode 会把它开放到你的网络。
- CVE 条目是第三方记录。PromptQuorum 没有复现其中任何一条。
- PicoClaw 与 OpenClaw 有什么不同？
- PicoClaw 用 Go 编写，OpenClaw 用 TypeScript 编写。Sipeed 称 PicoClaw 所需内存少得多，但其 README 与官网给出的 OpenClaw 数字不同（超过 1 GB 与超过 100 MB），此处两者都未实测。
- 不能完全离线。使用自己网络内的 Ollama 时，模型请求留在本地，但 Telegram 等聊天服务和网页搜索需要联网，官网也把访问模型所需的网络连接列为要求之一。
- PicoClaw 提供了一种按 MIT 许可证把小型 AI 智能体放到廉价开发板、旧手机和电脑上、并连接到你自己的 Ollama、vLLM 服务器或云端模型的方式。另一方面，开发者自己称其处于早期阶段，数据处理只在一条简短的常见问题回答中提及，PromptQuorum 也没有测试速度、内存占用或 Android 上的表现。它适合能在闲置硬件上试用的爱好者；在项目声明准备就绪之前，不应让它承担任何要求可靠或安全的任务。在依赖它之前，请先确认维护状态和上述安全报告。
- [PicoClaw 官网](https://picoclaw.io) — 产品概述、常见问题、硬件数据和页脚链接，核查于 2026 年 12 月 18 日。
- [PicoClaw 下载页](https://picoclaw.io/download) — 下载来源和初始化命令，核查于 2026 年 12 月 18 日。
- [GitHub 上的 PicoClaw](https://github.com/sipeed/picoclaw) — README、MIT 许可证、安全提示和提交记录，核查于 2026 年 12 月 18 日。
- [PicoClaw 发布页](https://github.com/sipeed/picoclaw/releases) — 2026 年 7 月 3 日的 0.3.1 版及其文件列表，核查于 2026 年 12 月 18 日。
- [PicoClaw 文档](https://docs.picoclaw.io) — 聊天渠道、Android 安装和配置指南，核查于 2026 年 12 月 18 日。
- [美国国家漏洞数据库](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — 上述 CVE 条目，核查于 2026 年 12 月 18 日。
- [拉取请求 3500](https://github.com/sipeed/picoclaw/pull/3500) — 称命令过滤器仍可被绕过的报告，2026 年 12 月 18 日 核查时尚未合并。
- PicoClaw 리뷰: 소형 기기의 로컬 AI를 위한 오픈소스 에이전트
- PicoClaw 리뷰: 로컬 AI 에이전트, GitHub·Sipeed
- PicoClaw는 하드웨어 기업 Sipeed가 Go로 작성한 무료 MIT 라이선스 개인용 AI 에이전트입니다. 저가 Linux 보드, 오래된 Android 휴대폰, 일반 데스크톱에서 실행하도록 설계되었으며, 사용자가 고른 언어 모델(클라우드 제공업체 또는 직접 운영하는 Ollama·vLLM 서버)로 요청을 전달합니다. 이 리뷰는 [picoclaw.io](https://picoclaw.io), [GitHub 저장소](https://github.com/sipeed/picoclaw), 프로젝트 문서를 바탕으로 하며 2026년 12월 18
- PicoClaw 리뷰: Sipeed가 GitHub에 공개한 무료 Go 에이전트. Ollama·vLLM 로컬 AI나 클라우드에 연결합니다. Android APK, 보안 보고, 유지 관리 현황.
- PicoClaw 리뷰: 채팅 앱을 직접 운영하는 로컬 AI 서버(Ollama·vLLM)나 클라우드 모델에 연결하는 Sipeed의 소형 오픈소스 에이전트. 출처로 확인된 것과 아닌 것.
- ⚠️ **2026년 8월 19일 이후 메인 브랜치에 업데이트가 없습니다. PicoClaw는 유지 관리되지 않을 수 있으니 사용 전에 확인하세요.** Sipeed의 무료(MIT) AI 에이전트로, 요청을 클라우드 모델이나 직접 운영하는 로컬 AI 서버(Ollama, vLLM)로 보냅니다.
- 유지 관리: 최신 안정 버전은 0.3.1(2026년 7월 3일)이며, 메인 브랜치의 마지막 업데이트는 3개월이 넘은 2026년 8월 19일입니다. 2026년 12월에도 커뮤니티의 풀 리퀘스트는 올라왔습니다.
- 이 리뷰는 picoclaw.io, GitHub 저장소, 문서 사이트를 바탕으로 2026년 12월 18일에 확인했습니다. PromptQuorum은 PicoClaw를 설치하거나 실행하거나 측정하지 않았으므로 속도, 메모리 사용량, 답변 품질은 평가하지 않습니다.
- Android에서 PicoClaw: APK 또는 Termux
- **문서로 안내된 방법은 두 가지입니다. 브라우저 화면을 쓰는 앱용 APK, 또는 Termux 안의 터미널 프로그램입니다.**
- **APK.** [picoclaw.io/download](https://picoclaw.io/download)에서 내려받아 설치하고 앱을 연 뒤 \"Start Service\"를 누르세요. 문서에 따르면 WebUI는 휴대폰 자체의 18800 포트에서 실행됩니다.
- **Termux.** [Termux 가이드](https://github.com/sipeed/picoclaw/blob/main/docs/guides/android-termux.md)는 ARM64 휴대폰을 대상으로 하며, termux-chroot로 Linux 빌드를 실행하고 화면이 잠긴 뒤에도 계속 돌아가도록 배터리 최적화를 끄라고 권합니다.
- **알려진 문제.** [Android 페이지](https://docs.picoclaw.io/docs/installation/android)는 오래된 시스템 WebView 때문에 설정 페이지가 제대로 작동하지 않을 수 있고, 일부 HiSilicon 기기에서는 호환성 문제가 있을 수 있다고 안내합니다.
- **무료 웹 검색.** README에 따르면 DuckDuckGo는 API 키 없이 작동합니다.
- **스킬.** README에 따르면 SKILL.md 파일로 정의된 추가 기능을 ClawHub에서 설치할 수 있습니다. 설치 전에 내용을 읽어 보세요.
- **미국 국립 취약점 데이터베이스(NVD)에는 버전 0.2.9 이하를 대상으로 2026년 4월부터 7월 사이에 공개된 PicoClaw 항목이 열두 건 넘게 있습니다. 이 가운데 0.3.1에서 수정된 것이 무엇인지는 이 리뷰에서 확인하지 않았습니다.**
- **보고된 결함**에는 웹 런처의 명령 주입([CVE-2026-6987](https://nvd.nist.gov/vuln/detail/CVE-2026-6987), 0.2.4 이하), 웹 가져오기 도구의 서버 측 요청 위조([CVE-2026-15317](https://nvd.nist.gov/vuln/detail/CVE-2026-15317), 0.2.9 이하), 런처의 부적절한 접근 제어([CVE-2026-15319](https://nvd.nist.gov/vuln/detail/CVE-2026-15319), 0.2.9 이하)가 있습니다.
- **명령 필터.** [CVE-2026-36045](https://nvd.nist.gov/vuln/detail/CVE-2026-36045)는 버전 0.1.2 이하로 등록되어 있지만, 2026년 12월 14일자 [열려 있는 풀 리퀘스트](https://github.com/sipeed/picoclaw/pull/3500)는 현재 코드에서도 명령 도구의 필터를 우회할 수 있다고 밝힙니다.
- **작업 공간 제한.** [설정 가이드](https://github.com/sipeed/picoclaw/blob/main/docs/guides/configuration.md)에 따르면 파일과 명령 접근은 기본적으로 에이전트의 작업 폴더로 제한됩니다. 이 설정은 켜 두세요.
- **채팅 접근.** 각 채널의 allow_from 목록에 본인의 사용자 ID를 넣으세요. 현재 코드에서는 목록이 비어 있으면 봇에게 메시지를 보낼 수 있는 누구나 사용할 수 있습니다.
- **네트워크 접근.** 꼭 필요하지 않다면 WebUI는 기기 안에서만 쓰세요. 런처의 -public 옵션과 Android 앱의 Public Mode는 네트워크에 개방합니다.
- CVE 항목은 제3자의 기록입니다. PromptQuorum은 그중 어느 것도 재현하지 않았습니다.
- PicoClaw는 OpenClaw와 어떻게 다른가요?
- PicoClaw는 Go, OpenClaw는 TypeScript로 작성되었습니다. Sipeed는 PicoClaw가 훨씬 적은 메모리를 쓴다고 하지만, README와 웹사이트가 제시하는 OpenClaw 수치는 서로 다르며(1GB 초과와 100MB 초과) 여기서는 어느 쪽도 측정하지 않았습니다.
- PicoClaw는 인터넷 연결 없이 작동하나요?
- 완전히는 아닙니다. 내 네트워크의 Ollama를 쓰면 모델 요청은 로컬에 남지만, Telegram 같은 채팅 서비스와 웹 검색에는 인터넷이 필요하며, 웹사이트도 모델에 접속하기 위한 연결을 요구 사항으로 적고 있습니다.
- PicoClaw는 MIT 라이선스로 작은 AI 에이전트를 저렴한 보드, 오래된 휴대폰, 컴퓨터에 올리고 직접 운영하는 Ollama·vLLM 서버나 클라우드 모델에 연결하는 방법입니다. 반면 개발사 스스로 초기 단계라고 밝히고, 데이터 처리는 짧은 FAQ 답변으로만 설명되며, PromptQuorum은 속도, 메모리 사용량, Android에서의 동작을 테스트하지 않았습니다. 남는 하드웨어에서 시험해 볼 수 있는 애호가에게 적합하며, 프로젝트가 준비되었다고 밝히기 전까지는 신뢰성이나 보안이 필요한 작업을 맡기지 않는 편이 좋습니다. 의존
- [PicoClaw 웹사이트](https://picoclaw.io) — 제품 개요, FAQ, 하드웨어 수치, 푸터 링크. 2026년 12월 18일 확인.
- [PicoClaw 다운로드 페이지](https://picoclaw.io/download) — 다운로드 출처와 온보딩 명령. 2026년 12월 18일 확인.
- [GitHub의 PicoClaw](https://github.com/sipeed/picoclaw) — README, MIT 라이선스, 보안 안내, 커밋 기록. 2026년 12월 18일 확인.
- [PicoClaw 릴리스](https://github.com/sipeed/picoclaw/releases) — 2026년 7월 3일의 버전 0.3.1과 파일 목록. 2026년 12월 18일 확인.
- [PicoClaw 문서](https://docs.picoclaw.io) — 채팅 채널, Android 설치, 설정 가이드. 2026년 12월 18일 확인.
- [National Vulnerability Database](https://nvd.nist.gov/vuln/detail/CVE-2026-36045) — 위에서 언급한 CVE 항목. 2026년 12월 18일 확인.
- [풀 리퀘스트 3500](https://github.com/sipeed/picoclaw/pull/3500) — 명령 필터를 여전히 우회할 수 있다는 보고. 2026년 12월 18일 확인 시점에 열려 있음.

## Justification of removed or replaced lines (2026-12-18, one per line)

1. [en] // docs.picoclaw.io, all checked 2026-11-01 — no hands-on te -- header comment: replaced to record the 2026-12-18 re-check
2. [en] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
3. [en] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
4. [en] "title": "PicoClaw Review: Open-Source AI Agent for Small De -- headline now says local AI (owner wording rule)
5. [en] "seoTitle": "PicoClaw Review: Small Open-Source AI Agent in  -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
6. [en] "intro": "PicoClaw is a free, MIT-licensed personal AI agent -- same paragraph; only the check date moved to 18 December 2026 and "built to run" reworded to "meant to run" (8-word competitor overlap)
7. [en] "metaDescription": "PicoClaw review: free MIT-licensed AI ag -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
8. [en] "twitterDescription": "PicoClaw review: a small open-source  -- local AI wording; same sources-confirm / do-not-confirm message
9. [en] "picoclaw install" -- keyword kept; comma added because new keywords follow
10. [en] "leadAnswerBlock": "**PicoClaw (version 0.3.1, released on 3 -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
11. [en] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
12. [en] "label": "Get It", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
13. [en] "Maintenance: the latest stable release, version 0.3.1, is f -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
14. [en] "text": "This review is based on picoclaw.io, the GitHub rep -- same "not installed, run or benchmarked" callout; only the check date moved
15. [en] "title": "Get It", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
16. [en] "**Portability.** One binary for x86_64, ARM, RISC-V, MIPS a -- text unchanged; comma added because free-search and skills items follow
17. [en] "Platforms": "macOS, Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
18. [en] "content": "PicoClaw is an MIT-licensed way to put a small A -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
19. [en] "[PicoClaw website](https://picoclaw.io) — product overview, -- source entry re-checked, date moved to 18 December 2026
20. [en] "[PicoClaw download page](https://picoclaw.io/download) — do -- source entry re-checked, date moved to 18 December 2026
21. [en] "[PicoClaw on GitHub](https://github.com/sipeed/picoclaw) —  -- source entry re-checked, date moved to 18 December 2026
22. [en] "[PicoClaw releases](https://github.com/sipeed/picoclaw/rele -- source entry re-checked, date moved to 18 December 2026
23. [en] "[PicoClaw documentation](https://docs.picoclaw.io) — chat c -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
24. [en] "headline": "PicoClaw Review: Open-Source AI Agent for Small -- schema headline follows the new H1
25. [en] "description": "PicoClaw review: a free, MIT-licensed person -- schema description follows the new meta description
26. [en] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
27. [de] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
28. [de] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
29. [de] "title": "PicoClaw-Rezension: Open-Source-KI-Agent für klein -- headline now says local AI (owner wording rule)
30. [de] "seoTitle": "PicoClaw-Rezension: Kleiner Open-Source-KI-Agen -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
31. [de] "intro": "PicoClaw ist ein kostenloser, MIT-lizenzierter per -- same paragraph; only the check date moved to 18 December 2026
32. [de] "metaDescription": "PicoClaw-Rezension: kostenloser KI-Agent -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
33. [de] "twitterDescription": "PicoClaw-Rezension: ein kleiner Open- -- local AI wording; same sources-confirm / do-not-confirm message
34. [de] "picoclaw installieren" -- keyword kept; comma added because new keywords follow
35. [de] "leadAnswerBlock": "**PicoClaw (Version 0.3.1, veröffentlich -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
36. [de] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
37. [de] "label": "Bezugsquelle", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
38. [de] "Pflege: Das neueste stabile Release, Version 0.3.1, stammt  -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
39. [de] "text": "Diese Rezension stützt sich auf picoclaw.io, das Gi -- same "not installed, run or benchmarked" callout; only the check date moved
40. [de] "title": "Bezugsquelle", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
41. [de] "**Portabilität.** Eine Binärdatei für x86_64, ARM, RISC-V,  -- text unchanged; comma added because free-search and skills items follow
42. [de] "Plattformen": "macOS, Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
43. [de] "content": "PicoClaw ist ein MIT-lizenzierter Weg, einen kle -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
44. [de] "[PicoClaw-Website](https://picoclaw.io) — Produktübersicht, -- source entry re-checked, date moved to 18 December 2026
45. [de] "[PicoClaw-Download-Seite](https://picoclaw.io/download) — B -- source entry re-checked, date moved to 18 December 2026
46. [de] "[PicoClaw auf GitHub](https://github.com/sipeed/picoclaw) — -- source entry re-checked, date moved to 18 December 2026
47. [de] "[PicoClaw-Releases](https://github.com/sipeed/picoclaw/rele -- source entry re-checked, date moved to 18 December 2026
48. [de] "[PicoClaw-Dokumentation](https://docs.picoclaw.io) — Chat-K -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
49. [es] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
50. [es] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
51. [es] "title": "Reseña de PicoClaw: agente de IA de código abierto -- headline now says local AI (owner wording rule)
52. [es] "seoTitle": "Reseña de PicoClaw: agente de IA ligero de códi -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
53. [es] "intro": "PicoClaw es un agente de IA personal gratuito, con -- same paragraph; only the check date moved to 18 December 2026
54. [es] "metaDescription": "Reseña de PicoClaw: agente de IA gratuit -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
55. [es] "twitterDescription": "Reseña de PicoClaw: un pequeño agente -- local AI wording; same sources-confirm / do-not-confirm message
56. [es] "instalar picoclaw" -- keyword kept; comma added because new keywords follow
57. [es] "leadAnswerBlock": "**PicoClaw (versión 0.3.1, publicada el  -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
58. [es] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
59. [es] "label": "Cómo conseguirla", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
60. [es] "Mantenimiento: la última versión estable, la 0.3.1, es del  -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
61. [es] "text": "Esta reseña se basa en picoclaw.io, el repositorio  -- same "not installed, run or benchmarked" callout; only the check date moved
62. [es] "title": "Cómo conseguirla", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
63. [es] "**Portabilidad.** Un solo binario para x86_64, ARM, RISC-V, -- text unchanged; comma added because free-search and skills items follow
64. [es] "Plataformas": "macOS, Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
65. [es] "content": "PicoClaw es una forma, con licencia MIT, de pone -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
66. [es] "[Sitio web de PicoClaw](https://picoclaw.io) — resumen del  -- source entry re-checked, date moved to 18 December 2026
67. [es] "[Página de descargas de PicoClaw](https://picoclaw.io/downl -- source entry re-checked, date moved to 18 December 2026
68. [es] "[PicoClaw en GitHub](https://github.com/sipeed/picoclaw) —  -- source entry re-checked, date moved to 18 December 2026
69. [es] "[Versiones de PicoClaw](https://github.com/sipeed/picoclaw/ -- source entry re-checked, date moved to 18 December 2026
70. [es] "[Documentación de PicoClaw](https://docs.picoclaw.io) — can -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
71. [fr] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
72. [fr] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
73. [fr] "title": "Test de PicoClaw : agent IA open source pour petit -- headline now says local AI (owner wording rule); drops "Test de", which implies testing
74. [fr] "seoTitle": "Test de PicoClaw : agent IA open source léger e -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
75. [fr] "intro": "PicoClaw est un agent IA personnel gratuit, sous l -- same paragraph; only the check date moved to 18 December 2026 and "test" wording changed to "review"
76. [fr] "metaDescription": "Test de PicoClaw : agent IA gratuit en G -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
77. [fr] "twitterDescription": "Test de PicoClaw : un petit agent IA  -- local AI wording; same sources-confirm / do-not-confirm message
78. [fr] "installer picoclaw" -- keyword kept; comma added because new keywords follow
79. [fr] "leadAnswerBlock": "**PicoClaw (version 0.3.1, publiée le 3  -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
80. [fr] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
81. [fr] "label": "Où l’obtenir", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
82. [fr] "Maintenance : la dernière version stable, la 0.3.1, date du -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
83. [fr] "text": "Ce test s’appuie sur picoclaw.io, le dépôt GitHub e -- same "not installed, run or benchmarked" callout; only the check date moved
84. [fr] "title": "Où l’obtenir", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
85. [fr] "**Portabilité.** Un seul binaire pour x86_64, ARM, RISC-V,  -- text unchanged; comma added because free-search and skills items follow
86. [fr] "Plateformes": "macOS, Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
87. [fr] "content": "PicoClaw est un moyen sous licence MIT de placer -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
88. [fr] "[Site de PicoClaw](https://picoclaw.io) — présentation du p -- source entry re-checked, date moved to 18 December 2026
89. [fr] "[Page de téléchargement de PicoClaw](https://picoclaw.io/do -- source entry re-checked, date moved to 18 December 2026
90. [fr] "[PicoClaw sur GitHub](https://github.com/sipeed/picoclaw) — -- source entry re-checked, date moved to 18 December 2026
91. [fr] "[Versions de PicoClaw](https://github.com/sipeed/picoclaw/r -- source entry re-checked, date moved to 18 December 2026
92. [fr] "[Documentation de PicoClaw](https://docs.picoclaw.io) — can -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
93. [ja] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
94. [ja] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
95. [ja] "title": "PicoClawレビュー：小型デバイス向けオープンソースAIエージェント", -- headline now says local AI (owner wording rule)
96. [ja] "seoTitle": "PicoClawレビュー：Go製オープンソースAIエージェント", -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
97. [ja] "intro": "PicoClawは、ハードウェア企業Sipeedが Go 言語で開発した、無料のMITライセンスの個 -- same paragraph; only the check date moved to 18 December 2026
98. [ja] "metaDescription": "PicoClawレビュー：Sipeed製のGo言語AIエージェント。小型ボード、 -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
99. [ja] "twitterDescription": "PicoClawレビュー：チャットアプリを自分のOllama・vLLMサー -- local AI wording; same sources-confirm / do-not-confirm message
100. [ja] "picoclaw インストール" -- keyword kept; comma added because new keywords follow
101. [ja] "leadAnswerBlock": "**PicoClaw（バージョン0.3.1、2026年7月3日公開）は、Sipe -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
102. [ja] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
103. [ja] "label": "入手方法", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
104. [ja] "保守状況：最新の安定版0.3.1は2026年7月3日、メインブランチの最新コミットは2026年8月19日のため、放置プ -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
105. [ja] "text": "このレビューは、picoclaw.io、GitHubリポジトリ、ドキュメントサイトに基づき、2026年 -- same "not installed, run or benchmarked" callout; only the check date moved
106. [ja] "title": "入手方法", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
107. [ja] "**移植性。** x86_64、ARM、RISC-V、MIPS、LoongArch向けの単一バイナリと、Android -- text unchanged; comma added because free-search and skills items follow
108. [ja] "対応環境": "macOS、Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
109. [ja] "content": "PicoClawは、MITライセンスで小さなAIエージェントを安価なボード、古いスマートフォン、 -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
110. [ja] "[PicoClaw公式サイト](https://picoclaw.io) — 製品概要、FAQ、ハードウェアの数値、フ -- source entry re-checked, date moved to 18 December 2026
111. [ja] "[PicoClawのダウンロードページ](https://picoclaw.io/download) — ダウンロード -- source entry re-checked, date moved to 18 December 2026
112. [ja] "[GitHubのPicoClaw](https://github.com/sipeed/picoclaw) — REA -- source entry re-checked, date moved to 18 December 2026
113. [ja] "[PicoClawのリリース](https://github.com/sipeed/picoclaw/releases -- source entry re-checked, date moved to 18 December 2026
114. [ja] "[PicoClawドキュメント](https://docs.picoclaw.io) — チャットチャンネルと設定ガイ -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
115. [pt] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
116. [pt] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
117. [pt] "title": "Análise do PicoClaw: agente de IA de código aberto -- headline now says local AI (owner wording rule)
118. [pt] "seoTitle": "Análise do PicoClaw: agente de IA leve e de cód -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
119. [pt] "intro": "O PicoClaw é um agente de IA pessoal gratuito, com -- same paragraph; only the check date moved to 18 December 2026
120. [pt] "metaDescription": "Análise do PicoClaw: agente de IA gratui -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
121. [pt] "twitterDescription": "Análise do PicoClaw: um pequeno agent -- local AI wording; same sources-confirm / do-not-confirm message
122. [pt] "instalar picoclaw" -- keyword kept; comma added because new keywords follow
123. [pt] "leadAnswerBlock": "**O PicoClaw (versão 0.3.1, lançada em 3 -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
124. [pt] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
125. [pt] "label": "Onde obter", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
126. [pt] "Manutenção: a versão estável mais recente, a 0.3.1, é de 3  -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
127. [pt] "text": "Esta análise se baseia no picoclaw.io, no repositór -- same "not installed, run or benchmarked" callout; only the check date moved
128. [pt] "title": "Onde obter", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
129. [pt] "**Portabilidade.** Um único binário para x86_64, ARM, RISC- -- text unchanged; comma added because free-search and skills items follow
130. [pt] "Plataformas": "macOS, Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
131. [pt] "content": "O PicoClaw é um jeito, com licença MIT, de coloc -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
132. [pt] "[Site do PicoClaw](https://picoclaw.io) — visão geral do pr -- source entry re-checked, date moved to 18 December 2026
133. [pt] "[Página de download do PicoClaw](https://picoclaw.io/downlo -- source entry re-checked, date moved to 18 December 2026
134. [pt] "[PicoClaw no GitHub](https://github.com/sipeed/picoclaw) —  -- source entry re-checked, date moved to 18 December 2026
135. [pt] "[Versões do PicoClaw](https://github.com/sipeed/picoclaw/re -- source entry re-checked, date moved to 18 December 2026
136. [pt] "[Documentação do PicoClaw](https://docs.picoclaw.io) — cana -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
137. [ar] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
138. [ar] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
139. [ar] "title": "مراجعة PicoClaw: وكيل ذكاء اصطناعي مفتوح المصدر لل -- headline now says local AI (owner wording rule)
140. [ar] "seoTitle": "مراجعة PicoClaw: وكيل ذكاء اصطناعي خفيف مفتوح ا -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
141. [ar] "intro": "PicoClaw وكيل ذكاء اصطناعي شخصي مجاني بترخيص MIT،  -- same paragraph; only the check date moved to 18 December 2026
142. [ar] "metaDescription": "مراجعة PicoClaw: وكيل ذكاء اصطناعي مجاني -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
143. [ar] "twitterDescription": "مراجعة PicoClaw: وكيل ذكاء اصطناعي صغ -- local AI wording; same sources-confirm / do-not-confirm message
144. [ar] "تثبيت picoclaw" -- keyword kept; comma added because new keywords follow
145. [ar] "leadAnswerBlock": "**PicoClaw (الإصدار 0.3.1، الصادر في 3 ي -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
146. [ar] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
147. [ar] "label": "كيف تحصل عليه", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
148. [ar] "الصيانة: أحدث إصدار مستقر، 0.3.1، صدر في 3 يوليو 2026، وآخر -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
149. [ar] "text": "تستند هذه المراجعة إلى picoclaw.io ومستودع GitHub و -- same "not installed, run or benchmarked" callout; only the check date moved
150. [ar] "title": "كيف تحصل عليه", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
151. [ar] "**قابلية النقل.** ملف تنفيذي واحد لمعمارية x86_64 وARM وRIS -- text unchanged; comma added because free-search and skills items follow
152. [ar] "المنصات": "macOS وLinux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
153. [ar] "content": "يتيح PicoClaw، بترخيص MIT، وضع وكيل ذكاء اصطناعي -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
154. [ar] "[موقع PicoClaw](https://picoclaw.io) — نظرة عامة على المنتج -- source entry re-checked, date moved to 18 December 2026
155. [ar] "[صفحة تنزيل PicoClaw](https://picoclaw.io/download) — مصادر -- source entry re-checked, date moved to 18 December 2026
156. [ar] "[PicoClaw على GitHub](https://github.com/sipeed/picoclaw) — -- source entry re-checked, date moved to 18 December 2026
157. [ar] "[إصدارات PicoClaw](https://github.com/sipeed/picoclaw/relea -- source entry re-checked, date moved to 18 December 2026
158. [ar] "[وثائق PicoClaw](https://docs.picoclaw.io) — قنوات الدردشة  -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
159. [zh] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
160. [zh] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
161. [zh] "title": "PicoClaw 评测：面向小型设备的开源 AI 智能体", -- headline now says local AI (owner wording rule); 评测 changed to 点评 so it does not imply measurement
162. [zh] "seoTitle": "PicoClaw 评测：Go 编写的轻量开源 AI 智能体", -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
163. [zh] "intro": "PicoClaw 是硬件公司 Sipeed 用 Go 语言编写的免费个人 AI 智能体，采用 MIT -- same paragraph; only the check date moved to 18 December 2026 and 评测 changed to 点评
164. [zh] "metaDescription": "PicoClaw 评测：Sipeed 用 Go 编写的免费 AI 智能体，适用于 -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
165. [zh] "twitterDescription": "PicoClaw 评测：Sipeed 推出的小型开源 AI 智能体，把聊天 -- local AI wording; same sources-confirm / do-not-confirm message
166. [zh] "picoclaw 安装" -- keyword kept; comma added because new keywords follow
167. [zh] "leadAnswerBlock": "**PicoClaw（0.3.1 版，2026 年 7 月 3 日发布）是 Si -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
168. [zh] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
169. [zh] "label": "获取方式", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
170. [zh] "维护情况：最新稳定版 0.3.1 发布于 2026 年 7 月 3 日，主分支最新提交为 2026 年 8 月 19  -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
171. [zh] "text": "本评测基于 picoclaw.io、GitHub 仓库和文档网站，核查于 2026 年 11 月 1  -- same "not installed, run or benchmarked" callout; only the check date moved
172. [zh] "title": "获取方式", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
173. [zh] "**可移植性。** 一个二进制文件即可覆盖 x86_64、ARM、RISC-V、MIPS 和 LoongArch，另有 -- text unchanged; comma added because free-search and skills items follow
174. [zh] "平台": "macOS、Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
175. [zh] "content": "PicoClaw 提供了一种按 MIT 许可证把小型 AI 智能体放到廉价开发板、旧手机和电脑上 -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
176. [zh] "[PicoClaw 官网](https://picoclaw.io) — 产品概述、常见问题、硬件数据和页脚链接，核查 -- source entry re-checked, date moved to 18 December 2026
177. [zh] "[PicoClaw 下载页](https://picoclaw.io/download) — 下载来源和初始化命令，核 -- source entry re-checked, date moved to 18 December 2026
178. [zh] "[GitHub 上的 PicoClaw](https://github.com/sipeed/picoclaw) —  -- source entry re-checked, date moved to 18 December 2026
179. [zh] "[PicoClaw 发布页](https://github.com/sipeed/picoclaw/releases) -- source entry re-checked, date moved to 18 December 2026
180. [zh] "[PicoClaw 文档](https://docs.picoclaw.io) — 聊天渠道和配置指南，核查于 202 -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
181. [ko] "dateModified": "2026-11-01", -- body changed, date moved to 2026-12-18
182. [ko] "next_refresh_due": "2027-05-01", -- due date brought forward to 2027-04-01 (maintenance and security status move quickly)
183. [ko] "title": "PicoClaw 리뷰: 소형 기기용 오픈소스 AI 에이전트", -- headline now says local AI (owner wording rule)
184. [ko] "seoTitle": "PicoClaw 리뷰: Go로 만든 가벼운 오픈소스 AI 에이전트", -- SEO title rewritten: local AI wording and, where the locale had query data or for consistency, APK/Android, Ollama or GitHub/Sipeed; brand kept first
185. [ko] "intro": "PicoClaw는 하드웨어 기업 Sipeed가 Go로 작성한 무료 MIT 라이선스 개인용  -- same paragraph; only the check date moved to 18 December 2026
186. [ko] "metaDescription": "PicoClaw 리뷰: Sipeed의 무료 Go 기반 AI 에이전트. 소 -- rewritten to name Android APK, security and maintenance status now on the page; "untested" stays in the page callout
187. [ko] "twitterDescription": "PicoClaw 리뷰: 채팅 앱을 직접 운영하는 Ollama·vLL -- local AI wording; same sources-confirm / do-not-confirm message
188. [ko] "picoclaw 설치" -- keyword kept; comma added because new keywords follow
189. [ko] "leadAnswerBlock": "**PicoClaw(버전 0.3.1, 2026년 7월 3일 출시)는 Si -- now opens with the required no-update-since warning; version and date remain in the TL;DR and Get It note, the no-built-in-model point remains in the quick answer
190. [ko] "updatedDate": "2026-11" -- quick answer date moved to 2026-12
191. [ko] "label": "설치 방법", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
192. [ko] "유지 관리: 최신 안정 버전 0.3.1은 2026년 7월 3일, 메인 브랜치의 최신 커밋은 2026년 8월 -- old statement that no stale warning applies was false (main branch 121 days without a commit); replaced by the stale statement
193. [ko] "text": "이 리뷰는 picoclaw.io, GitHub 저장소, 문서 사이트를 바탕으로 2026년 1 -- same "not installed, run or benchmarked" callout; only the check date moved
194. [ko] "title": "설치 방법", -- Get It heading/TOC label now also names download and GitHub (GSC query "picoclaw github")
195. [ko] "**이식성.** x86_64, ARM, RISC-V, MIPS, LoongArch용 단일 바이너리와 And -- text unchanged; comma added because free-search and skills items follow
196. [ko] "플랫폼": "macOS, Linux", -- Hermes Agent platforms corrected: native Windows is supported (sibling tile and upstream README)
197. [ko] "content": "PicoClaw는 MIT 라이선스로 작은 AI 에이전트를 저렴한 보드, 오래된 휴대폰, -- verdict kept in full; one sentence appended pointing to maintenance status and security reports
198. [ko] "[PicoClaw 웹사이트](https://picoclaw.io) — 제품 개요, FAQ, 하드웨어 수치, -- source entry re-checked, date moved to 18 December 2026
199. [ko] "[PicoClaw 다운로드 페이지](https://picoclaw.io/download) — 다운로드 출처 -- source entry re-checked, date moved to 18 December 2026
200. [ko] "[GitHub의 PicoClaw](https://github.com/sipeed/picoclaw) — RE -- source entry re-checked, date moved to 18 December 2026
201. [ko] "[PicoClaw 릴리스](https://github.com/sipeed/picoclaw/releases) -- source entry re-checked, date moved to 18 December 2026
202. [ko] "[PicoClaw 문서](https://docs.picoclaw.io) — 채팅 채널과 설정 가이드. 20 -- source entry re-checked, date moved to 18 December 2026; now also covers the Android installation guide
203. [file end] } -- closing brace only; rewritten by serialisation, no text lost
- FR getIt note, "Version testée : 0.3.1 ..." replaced by "Version examinée : 0.3.1 ...": risk fix, "testée" implied hands-on testing that did not happen; EN says "Version reviewed".
- [en] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [de] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [es] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [fr] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [ja] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [pt] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [ar] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [zh] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.
- [ko] data-flow note "PromptQuorum has not inspected network traffic or the code" (localized) narrowed to "not inspected network traffic or audited the code": risk fix, the review now cites agent.go code it read, so the old sentence had become false.

## 2026-12-19 (vs HEAD)
- [Pull request 3500](https://github.com/sipeed/picoclaw/pull/3500) — open report that the command filter can still be bypassed.
- Wie richte ich PicoClaw mit Ollama ein?
- Führen Sie picoclaw onboard aus und ergänzen Sie in ~/.picoclaw/config.json unter model_list einen Eintrag mit model_name (etwa local-llama), model ollama/llama3.1:8b und api_base http://localhost:11434/v1; tragen Sie denselben model_name als Standardmodell unter agents.defaults ein. Ein API-Schlüss
- [PicoClaw-README zu Version 0.3.1](https://github.com/sipeed/picoclaw/blob/v0.3.1/README.md) und [Ollama-FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — Einrichtung mit Ollama und Netzwerkadresse.
- PicoClawをOllamaで使うにはどう設定しますか？
- picoclaw onboardを実行し、~/.picoclaw/config.jsonのmodel_listに、model_name（例：local-llama）、model「ollama/llama3.1:8b」、api_base「http://localhost:11434/v1」の項目を追加します。同じmodel_nameをagents.defaultsの既定モデルに指定します。READMEによれば、APIキーは不要です。Ollamaが別のマシンで動いている場合は、localhostをそのマシンのアドレスに置き換えます。Ollamaは初期設定では127.0.0.1でしか待ち受けないため
- [PicoClaw 0.3.1のREADME](https://github.com/sipeed/picoclaw/blob/v0.3.1/README.md)と[OllamaのFAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — Ollamaでの設定とネットワークアドレス。
- PicoClaw를 Ollama와 함께 사용하려면 어떻게 설정합니까?
- picoclaw onboard를 실행한 뒤 ~/.picoclaw/config.json의 model_list에 model_name(예: local-llama), model \"ollama/llama3.1:8b\", api_base \"http://localhost:11434/v1\" 항목을 추가합니다. 같은 model_name을 agents.defaults의 기본 모델로 지정합니다. README에 따르면 API 키는 필요하지 않습니다. Ollama가 다른 컴퓨터에서 실행 중이면 localhost를 그 컴퓨터의 주소로 바꿉니다. Oll
- [PicoClaw 0.3.1 README](https://github.com/sipeed/picoclaw/blob/v0.3.1/README.md)와 [Ollama FAQ](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — Ollama 설정과 네트워크 주소.
