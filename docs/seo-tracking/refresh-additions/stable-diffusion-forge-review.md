
## 2026-12-18 (vs origin/main)
- /images/stable-diffusion-forge-review-hero-en.webp
- Stable Diffusion WebUI Forge Review: AUTOMATIC1111 Fork
- Stable Diffusion WebUI Forge is a free AGPL-3.0 AUTOMATIC1111 fork. Install steps, VRAM by GPU, no update since 2025, plus the Neo and reForge forks.
- Stable Diffusion WebUI Forge is a free, open-source (AGPL-3.0) local image-generation web app — a fork of AUTOMATIC1111\'s Stable Diffusion WebUI built by lllyasviel, the creator of ControlNet. It rebuilds GPU memory handling with the aim of faster inference and lower VRAM use, adds built-in Control
- Forge Forks: Neo, Classic and reForge
- Stable Diffusion WebUI Forge is a free, open-source (AGPL-3.0) fork of AUTOMATIC1111\'s Stable Diffusion WebUI, built by ControlNet creator lllyasviel, that re-architects GPU memory management with the aim of faster inference and lower VRAM use while keeping much of the original WebUI\'s extension s
- Forge is the same basic Stable Diffusion image-generation web app you may know from the AUTOMATIC1111 WebUI, rebuilt under the hood with the aim of running faster and needing less graphics-card memory for the same image. You install it the same way — a one-click Windows package or a manual clone-and
- Forks: according to its README, Forge Neo continues the newer Forge line (release 2.34 on December 11, 2026); Forge Classic only gets critical bug fixes; reForge is a separate fork (see the forks section)
- Base version: per its README, Forge is based on SD-WebUI 1.10.1, the same version as the latest AUTOMATIC1111 release (v1.10.1)
- Forge's own NEWS.md documented a planned migration to Gradio 5, originally targeted for around March 2025 with a June 2025 fallback date; the README still points to a Gradio 4 guide, and this review found no confirmation that the migration has completed. The repository is not archived and stays publ
- Forge\'s own README maintains a status table tracking which components (diffusion backends, memory management, specific model types) are considered stable versus still under construction — check that table directly on the [GitHub repository](https://github.com/lllyasviel/stable-diffusion-webui-forge
- **GPU vendor:** all three one-click packages in the README are CUDA builds, and the README documents no AMD or Intel package; Forge Neo\'s README links a community AMD guide, which covers Forge Neo, not the original Forge.
- There is no single official .exe or .dmg installer — Windows users typically use the packaged build above, while macOS and Linux users set up Forge via git clone plus a Python virtual environment, the same pattern used by the original AUTOMATIC1111 WebUI. A GPU is strongly recommended for practical 
- **GPU Weight:** the same guide warns that a GPU Weight set too high can cause GPU problems and run about 10x slower, while smaller values leave more free VRAM for larger images.
- Rebuilt UNet-patching backend; aims: less VRAM, more speed
- Forge Forks: Neo, Classic and reForge
- **According to its README, Forge Neo continues the newer Forge line, and it is still updated: its repository had release 2.34 on December 11, 2026 and a push on December 18, 2026 (GitHub API), while the original Forge repository has had no push since July 31, 2025.** The forks below are separate pro
- Release 2.34 on December 11, 2026
- Newer Forge line (Gradio 4.40.0), newer models
- Forge Classic (`classic` branch)
- Critical bug fixes only (README)
- Older Forge line (Gradio 3.41.2), SD1/SDXL only
- Push on December 18, 2026
- Gradio UI on a ComfyUI backend (per description)
- No push since July 31, 2025
- Based on SD-WebUI 1.10.1; Gradio 4
- **Forge Neo:** installs from the `neo` branch of [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) with `git clone ... --branch neo`; the README recommends a Python 3.13 environment created with uv, installs the requirements on first launch, and points Linux and
- **Newer models:** the Neo README lists model families the original Forge README does not mention, including Qwen-Image, Z-Image, Flux.2 Klein (4B and 9B) and Wan 2.2 video (14B); check its README for the current list and the requirements of each model.
- **Existing model folders:** Neo has launch flags (`--forge-ref-a1111-home`, `--forge-ref-comfy-home`) that point it to an AUTOMATIC1111 or ComfyUI install, so you can load that install\'s model folders without copying files.
- **Forge Classic:** the `classic` branch of the same repository archives the older Forge line (Gradio 3.41.2) for SD 1.5 and SDXL checkpoints only; its README says it will no longer receive updates other than critical bug fixes and recommends Neo instead.
- **reForge:** Panchovix\'s [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge) describes itself on GitHub as a "General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models" and had a push on December 18, 2026. Its README als
- **Limits to know:** the Neo README says issues regarding AMD GPUs and third-party extensions "will simply be ignored", so AMD users and extension-heavy workflows should read each README before switching. The README also lists SD2, SD3, Hypernetworks, DirectML and `bitsandbytes` support as removed.
- **Licenses:** GitHub lists the Neo and Classic repository as AGPL-3.0 and reForge with AGPL-3.0 and GPL-3.0 licenses; read each LICENSE file before you use a fork commercially or as a network service.
- These forks change which extensions, models and install steps work, and this review has not tested them. Compare the READMEs and confirm that your extensions run before you replace a working Forge install.
- You want the Forge interface with current model support: compare Forge Neo in the [forks section](#forge-forks) first, and read its README limits on AMD GPUs and third-party extensions
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — according to its README, a continuation of the newer Forge line, with recent updates; see the [forks section](#forge-forks) for status, install and limits.
- No, but it is closely related. Forge is a fork built directly on top of AUTOMATIC1111\'s Stable Diffusion WebUI, reusing much of its checkpoint format and extension API while rebuilding the backend that manages GPU memory and model execution with the aim of lower VRAM use and faster inference.
- If you want actively developed tools, compare Forge Neo, ComfyUI, InvokeAI and SD.Next, which all had pushes on December 17 or 18, 2026 per the GitHub API. The original AUTOMATIC1111 WebUI has had no update since March 2, 2026, so it is not a more active choice either; see the [AUTOMATIC1111 review]
- Which Forge fork is still updated: Forge Neo, Classic or reForge?
- Forge Neo and reForge both had GitHub pushes on December 18, 2026, and Neo published release 2.34 on December 11, 2026. Forge Classic archives the older Forge line, and its README says it receives only critical bug fixes and recommends Neo. The original lllyasviel repository has had no push since Ju
- Where do I download Stable Diffusion WebUI Forge?
- The original Forge ships as one-click 7z packages (Windows, CUDA builds) on its [GitHub Releases page](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases): extract, run `update.bat`, then `run.bat`. Forge Neo installs by cloning the `neo` branch of its [GitHub repository](https://gi
- Can I reuse my AUTOMATIC1111 checkpoints and extensions in Forge?
- Often, but not for every extension. Forge\'s README describes an advanced install that lets you reuse the checkpoints and extensions of an existing AUTOMATIC1111 install, with the warning that you should know what you are doing, and compatibility is not guaranteed for every extension. Forge Neo also
- Are Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, Forge UI and SD WebUI Forge the same thing?
- Yes. People write the name several ways — Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, SD WebUI Forge, webui-forge or just Forge — and all of them mean lllyasviel\'s repository, a fork of the AUTOMATIC1111 WebUI. Forge Neo, Forge Classic and reForge are separate forks, not other name
- https://github.com/Haoming02/sd-webui-forge-classic
- Forge Neo and Classic on GitHub
- Repository of the Neo and Classic branches with README, install steps and release list.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- Repository of the reForge fork with its description and license information.
- /images/stable-diffusion-forge-review-hero-de.webp
- Stable Diffusion WebUI Forge Review: AUTOMATIC1111-Fork
- Stable Diffusion WebUI Forge ist ein freier AGPL-3.0-Fork von AUTOMATIC1111: Installation, VRAM nach GPU, kein Update seit 2025, dazu Neo und reForge.
- Stable Diffusion WebUI Forge ist eine kostenlose, quelloffene (AGPL-3.0) lokale Web-App zur Bildgenerierung — ein Fork von AUTOMATIC1111s Stable Diffusion WebUI, entwickelt von lllyasviel, dem Schöpfer von ControlNet. Sie baut die GPU-Speicherverwaltung mit dem Ziel schnellerer Inferenz und geringer
- Forge-Forks: Neo, Classic und reForge
- Stable Diffusion WebUI Forge ist ein kostenloser, quelloffener (AGPL-3.0) Fork von AUTOMATIC1111s Stable Diffusion WebUI, entwickelt von ControlNet-Erfinder lllyasviel, der die GPU-Speicherverwaltung mit dem Ziel schnellerer Inferenz und geringeren VRAM-Verbrauchs neu aufbaut und dabei viele Erweite
- Forge ist im Kern dieselbe Stable-Diffusion-Bildgenerierungs-Webanwendung, die Sie vielleicht von der AUTOMATIC1111-WebUI kennen, nur unter der Haube neu gebaut, mit dem Ziel, schneller zu laufen und für dasselbe Bild weniger Grafikkartenspeicher zu benötigen. Die Installation funktioniert genauso —
- Forks: Laut README setzt Forge Neo die neuere Forge-Linie fort (Release 2.34 am 11. Dezember 2026); Forge Classic erhält nur kritische Bugfixes; reForge ist ein eigener Fork (siehe Abschnitt zu den Forks)
- Basisversion: Laut README basiert Forge auf SD-WebUI 1.10.1, derselben Version wie das neueste AUTOMATIC1111-Release (v1.10.1)
- Forges eigene NEWS.md dokumentierte eine geplante Migration auf Gradio 5, ursprünglich für etwa März 2025 mit einem Ausweichtermin im Juni 2025 vorgesehen; das README verweist weiterhin auf eine Gradio-4-Anleitung, und diese Review fand keine Bestätigung, dass die Migration abgeschlossen ist. Das Re
- Forges eigene README pflegt eine Statustabelle, die zeigt, welche Komponenten (Diffusions-Backends, Speicherverwaltung, bestimmte Modelltypen) als stabil gelten und welche noch "im Aufbau" sind — prüfen Sie diese Tabelle direkt im [GitHub-Repository](https://github.com/lllyasviel/stable-diffusion-we
- **GPU-Hersteller:** Alle drei Ein-Klick-Pakete im README sind CUDA-Builds, und das README dokumentiert kein AMD- oder Intel-Paket; das README von Forge Neo verlinkt eine Community-Anleitung für AMD, die Forge Neo behandelt, nicht das ursprüngliche Forge.
- Es gibt keinen einzelnen offiziellen .exe- oder .dmg-Installer — Windows-Nutzer verwenden in der Regel den obigen paketierten Build, während macOS- und Linux-Nutzer Forge per Git Clone plus Python-Virtualenv einrichten, demselben Muster wie bei der ursprünglichen AUTOMATIC1111-WebUI. Eine GPU wird f
- Neues UNet-Backend; Ziel: weniger VRAM, mehr Tempo
- Forge-Forks: Neo, Classic und reForge
- **Forge Neo setzt laut seinem README die neuere Forge-Linie fort und wird weiter aktualisiert: Das Repository hatte am 11. Dezember 2026 das Release 2.34 und am 18. Dezember 2026 einen Push (GitHub-API), während das ursprüngliche Forge-Repository seit dem 31. Juli 2025 keinen Push mehr hatte.** Die 
- Release 2.34 am 11. Dezember 2026
- Neuere Forge-Linie (Gradio 4.40.0), neuere Modelle
- Forge Classic (Branch `classic`)
- Nur kritische Bugfixes (README)
- Ältere Forge-Linie (Gradio 3.41.2), nur SD1/SDXL
- Push am 18. Dezember 2026
- Gradio-UI auf ComfyUI-Backend (laut Beschreibung)
- Kein Push seit 31. Juli 2025
- Basis SD-WebUI 1.10.1; Gradio 4
- **Forge Neo:** Die Installation erfolgt über den Branch `neo` von [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) mit `git clone ... --branch neo`; das README empfiehlt eine mit uv erstellte Python-3.13-Umgebung, installiert die Abhängigkeiten beim ersten Star
- **Neuere Modelle:** Das Neo-README listet Modellfamilien, die das ursprüngliche Forge-README nicht erwähnt, darunter Qwen-Image, Z-Image, Flux.2 Klein (4B und 9B) und Wan 2.2 Video (14B); die aktuelle Liste und die Anforderungen jedes Modells stehen in seinem README.
- **Vorhandene Modellordner:** Neo bietet Startoptionen (`--forge-ref-a1111-home`, `--forge-ref-comfy-home`), die auf eine AUTOMATIC1111- oder ComfyUI-Installation verweisen, sodass sich deren Modellordner ohne Kopieren laden lassen.
- **Forge Classic:** Der Branch `classic` desselben Repositorys archiviert die ältere Forge-Linie (Gradio 3.41.2) nur für SD-1.5- und SDXL-Checkpoints; laut README erhält er keine Updates außer kritischen Bugfixes und empfiehlt stattdessen Neo.
- **reForge:** [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge) von Panchovix beschreibt sich auf GitHub als „General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models“ und hatte am 18. Dezember 2026 einen Push. Sein REA
- **Grenzen:** Laut Neo-README werden Issues zu AMD-GPUs und zu Erweiterungen von Drittanbietern ignoriert (im Original: „will simply be ignored“); AMD-Nutzer und erweiterungslastige Workflows sollten daher vor dem Wechsel jedes README lesen. Außerdem führt das README die Unterstützung für SD2, SD3, H
- **Lizenzen:** GitHub führt das Neo-/Classic-Repository als AGPL-3.0 und reForge mit den Lizenzen AGPL-3.0 und GPL-3.0; lesen Sie die jeweilige LICENSE-Datei, bevor Sie einen Fork gewerblich oder als Netzwerkdienst nutzen.
- Die Forks verändern, welche Erweiterungen, Modelle und Installationsschritte funktionieren; diese Review hat sie nicht getestet. Vergleichen Sie die READMEs und prüfen Sie, ob Ihre Erweiterungen laufen, bevor Sie eine funktionierende Forge-Installation ersetzen.
- Sie die Forge-Oberfläche mit aktueller Modellunterstützung wollen: Vergleichen Sie zuerst Forge Neo im [Abschnitt zu den Forks](#forge-forks) und lesen Sie die README-Einschränkungen zu AMD-GPUs und Drittanbieter-Erweiterungen
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — laut README eine Fortsetzung der neueren Forge-Linie mit aktuellen Updates; Status, Installation und Einschränkungen stehen im [Abschnitt zu den Forks](#forge-forks).
- Stable Diffusion WebUI Forge ([github.com/lllyasviel/stable-diffusion-webui-forge](https://github.com/lllyasviel/stable-diffusion-webui-forge)) ist eine kostenlose, quelloffene lokale Webanwendung zur Bildgenerierung, entwickelt als Fork auf Basis von AUTOMATIC1111s Stable Diffusion WebUI von lllyas
- Nein, aber eng verwandt. Forge ist ein Fork, der direkt auf AUTOMATIC1111s Stable Diffusion WebUI aufbaut, weite Teile von deren Checkpoint-Format und Erweiterungs-API übernimmt und dabei das Backend für Speicherverwaltung und Modellausführung mit dem Ziel geringeren VRAM-Verbrauchs und schnellerer 
- Wer aktiv entwickelte Tools möchte, sollte Forge Neo, ComfyUI, InvokeAI und SD.Next vergleichen, die laut GitHub-API alle am 17. oder 18. Dezember 2026 Pushes hatten. Die ursprüngliche AUTOMATIC1111-WebUI hat seit dem 2. März 2026 kein Update erhalten und ist daher ebenfalls keine aktivere Wahl; sie
- Welcher Forge-Fork wird noch aktualisiert: Forge Neo, Classic oder reForge?
- Forge Neo und reForge hatten beide am 18. Dezember 2026 GitHub-Pushes, und Neo veröffentlichte am 11. Dezember 2026 das Release 2.34. Forge Classic archiviert die ältere Forge-Linie; laut README erhält es nur kritische Bugfixes und empfiehlt Neo. Das ursprüngliche lllyasviel-Repository hatte seit de
- Wo lade ich Stable Diffusion WebUI Forge herunter?
- Das ursprüngliche Forge erscheint als Ein-Klick-7z-Paket (Windows, CUDA-Builds) auf der [GitHub-Releases-Seite](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases): entpacken, `update.bat` ausführen, dann `run.bat`. Forge Neo wird installiert, indem Sie den Branch `neo` seines [GitH
- Kann ich meine AUTOMATIC1111-Checkpoints und -Erweiterungen in Forge weiterverwenden?
- Oft, aber nicht bei jeder Erweiterung. Das Forge-README beschreibt eine erweiterte Installation, mit der sich Checkpoints und Erweiterungen einer bestehenden AUTOMATIC1111-Installation weiterverwenden lassen — mit dem Hinweis, dass Sie wissen sollten, was Sie tun; die Kompatibilität ist nicht für je
- Sind Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, Forge UI und SD WebUI Forge dasselbe?
- Ja. Der Name wird unterschiedlich geschrieben — Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, SD WebUI Forge, webui-forge oder nur Forge —, gemeint ist stets das Repository von lllyasviel, ein Fork der AUTOMATIC1111-WebUI. Forge Neo, Forge Classic und reForge sind eigenständige Forks,
- https://github.com/Haoming02/sd-webui-forge-classic
- Forge Neo und Classic auf GitHub
- Repository der Branches Neo und Classic mit README, Installationsschritten und Release-Liste.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- Repository des reForge-Forks mit Beschreibung und Lizenzangaben.
- /images/stable-diffusion-forge-review-hero-fr.webp
- Stable Diffusion WebUI Forge Avis : le fork d\'AUTOMATIC1111
- Stable Diffusion WebUI Forge est un fork libre d\'AUTOMATIC1111 (AGPL-3.0) : installation, VRAM par GPU, sans mise à jour depuis 2025, forks Neo, reForge.
- Stable Diffusion WebUI Forge est une application web locale gratuite et open source (AGPL-3.0) de génération d\'images — un fork de Stable Diffusion WebUI d\'AUTOMATIC1111 créé par lllyasviel, le créateur de ControlNet. Elle reconstruit la gestion de la mémoire GPU en visant une inférence plus rapid
- Forks de Forge : Neo, Classic et reForge
- Stable Diffusion WebUI Forge est un fork gratuit et open source (AGPL-3.0) de la WebUI Stable Diffusion d\'AUTOMATIC1111, créé par lllyasviel, créateur de ControlNet, qui repense la gestion de la mémoire GPU en visant une inférence plus rapide et une VRAM réduite, tout en conservant une bonne partie
- Forge, c\'est la même application web de génération d\'images Stable Diffusion que vous connaissez peut-être via la WebUI AUTOMATIC1111, reconstruite en coulisses dans le but de tourner plus vite et de consommer moins de mémoire de carte graphique pour la même image. L\'installation fonctionne de la
- Forks : selon son README, Forge Neo poursuit la ligne récente de Forge (version 2.34 le 11 décembre 2026) ; Forge Classic ne reçoit que des corrections critiques ; reForge est un fork distinct (voir la section sur les forks)
- Version de base : selon son README, Forge repose sur SD-WebUI 1.10.1, la même version que la dernière version d\'AUTOMATIC1111 (v1.10.1)
- Le NEWS.md de Forge documentait une migration prévue vers Gradio 5, visée vers mars 2025 avec une date de repli en juin 2025 ; le README renvoie toujours à un guide Gradio 4, et cette revue n'a trouvé aucune confirmation que la migration soit terminée. Le dépôt n'est pas archivé et reste public, ave
- Le propre README de Forge tient à jour un tableau de statut indiquant quels composants (backends de diffusion, gestion de la mémoire, types de modèles spécifiques) sont considérés comme stables ou encore « en construction » — consultez ce tableau directement sur le [dépôt GitHub](https://github.com/
- **Fabricant du GPU :** les trois paquets en un clic du README sont des builds CUDA, et le README ne documente aucun paquet AMD ou Intel ; le README de Forge Neo renvoie à un guide communautaire AMD, qui porte sur Forge Neo et non sur le Forge d\'origine.
- Il n\'existe pas d\'installateur .exe ou .dmg officiel unique — les utilisateurs Windows utilisent en général le build packagé ci-dessus, tandis que les utilisateurs macOS et Linux installent Forge par clonage Git plus environnement virtuel Python, le même schéma que la WebUI AUTOMATIC1111 d\'origin
- Backend UNet reconstruit ; vise moins de VRAM et plus vite
- Forks de Forge : Neo, Classic et reForge
- **Selon son README, Forge Neo poursuit la ligne récente de Forge, et il reste mis à jour : son dépôt a publié la version 2.34 le 11 décembre 2026 et a reçu un push le 18 décembre 2026 (API GitHub), alors que le dépôt Forge d\'origine n\'a reçu aucun push depuis le 31 juillet 2025.** Les forks ci-des
- Forge Neo (branche `neo`)
- Version 2.34 le 11 décembre 2026
- Ligne Forge récente (Gradio 4.40.0), modèles récents
- Forge Classic (branche `classic`)
- Corrections critiques seulement (README)
- Ancienne ligne Forge (Gradio 3.41.2), SD1/SDXL seulement
- UI Gradio sur backend ComfyUI (selon la description)
- Aucun push depuis le 31 juillet 2025
- Base SD-WebUI 1.10.1 ; Gradio 4
- **Forge Neo :** s\'installe depuis la branche `neo` de [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) avec `git clone ... --branch neo` ; le README recommande un environnement Python 3.13 créé avec uv, installe les dépendances au premier lancement et renvoie 
- **Modèles récents :** le README de Neo liste des familles de modèles que le README de Forge d\'origine ne mentionne pas, dont Qwen-Image, Z-Image, Flux.2 Klein (4B et 9B) et la vidéo Wan 2.2 (14B) ; consultez son README pour la liste actuelle et les exigences de chaque modèle.
- **Dossiers de modèles existants :** Neo propose des options de lancement (`--forge-ref-a1111-home`, `--forge-ref-comfy-home`) qui pointent vers une installation AUTOMATIC1111 ou ComfyUI, afin de charger ses dossiers de modèles sans copier de fichiers.
- **Forge Classic :** la branche `classic` du même dépôt archive l\'ancienne ligne de Forge (Gradio 3.41.2) pour les checkpoints SD 1.5 et SDXL uniquement ; son README indique qu\'elle ne recevra plus de mises à jour hormis des corrections critiques et recommande Neo à la place.
- **reForge :** [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge) de Panchovix se décrit sur GitHub comme « General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models » et a reçu un push le 18 décembre 2026. Son README ave
- **Limites à connaître :** le README de Neo indique que les issues concernant les GPU AMD et les extensions tierces seront ignorées (dans l\'original : « will simply be ignored ») ; les utilisateurs AMD et les workflows riches en extensions devraient donc lire chaque README avant de changer. Le READM
- **Licences :** GitHub affiche le dépôt Neo/Classic en AGPL-3.0 et reForge avec les licences AGPL-3.0 et GPL-3.0 ; lisez chaque fichier LICENSE avant d\'utiliser un fork à titre commercial ou comme service réseau.
- Les forks modifient les extensions, les modèles et les étapes d\'installation qui fonctionnent, et cette revue ne les a pas testés. Comparez les README et vérifiez que vos extensions fonctionnent avant de remplacer une installation Forge qui marche.
- Vous voulez l\'interface Forge avec une prise en charge récente des modèles : comparez d\'abord Forge Neo dans la [section sur les forks](#forge-forks) et lisez ses limites annoncées pour les GPU AMD et les extensions tierces
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — selon son README, une continuation de la ligne récente de Forge, avec des mises à jour récentes ; voir la [section sur les forks](#forge-forks) pour l\'état, l\'installation et les limites.
- Non, mais il en est très proche. Forge est un fork bâti directement sur la WebUI Stable Diffusion d\'AUTOMATIC1111, reprenant une grande partie de son format de checkpoint et de son API d\'extensions tout en reconstruisant le backend de gestion mémoire et d\'exécution des modèles dans le but de rédu
- Si vous voulez des outils activement développés, comparez Forge Neo, ComfyUI, InvokeAI et SD.Next, qui ont tous reçu des pushes le 17 ou le 18 décembre 2026 selon l\'API GitHub. L\'interface AUTOMATIC1111 d\'origine n\'a reçu aucune mise à jour depuis le 2 mars 2026 et n\'est donc pas un choix plus 
- Quel fork de Forge est encore mis à jour : Forge Neo, Classic ou reForge ?
- Forge Neo et reForge ont tous deux reçu des pushes GitHub le 18 décembre 2026, et Neo a publié la version 2.34 le 11 décembre 2026. Forge Classic archive l\'ancienne ligne de Forge ; son README indique qu\'il ne reçoit que des corrections critiques et recommande Neo. Le dépôt d\'origine de lllyasvie
- Où télécharger Stable Diffusion WebUI Forge ?
- Forge d\'origine est distribué en paquets 7z en un clic (Windows, builds CUDA) sur sa [page GitHub Releases](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases) : extrayez, lancez `update.bat`, puis `run.bat`. Forge Neo s\'installe en clonant la branche `neo` de son [dépôt GitHub](h
- Puis-je réutiliser mes checkpoints et extensions AUTOMATIC1111 dans Forge ?
- Souvent, mais pas pour toutes les extensions. Le README de Forge décrit une installation avancée qui permet de réutiliser les checkpoints et les extensions d\'une installation AUTOMATIC1111 existante, en précisant qu\'il faut savoir ce que l\'on fait ; la compatibilité n\'est pas garantie pour chaqu
- Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, Forge UI et SD WebUI Forge, est-ce la même chose ?
- Oui. Le nom s\'écrit de plusieurs façons — Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, SD WebUI Forge, webui-forge ou simplement Forge — et toutes désignent le dépôt de lllyasviel, un fork de l\'interface AUTOMATIC1111. Forge Neo, Forge Classic et reForge sont des forks distincts, p
- https://github.com/Haoming02/sd-webui-forge-classic
- Forge Neo et Classic sur GitHub
- Dépôt des branches Neo et Classic avec README, étapes d\'installation et liste des versions.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- Dépôt du fork reForge avec sa description et ses informations de licence.
- /images/stable-diffusion-forge-review-hero-ja.webp
- Stable Diffusion WebUI Forgeレビュー：AUTOMATIC1111フォーク
- Stable Diffusion WebUI ForgeはAUTOMATIC1111のAGPL-3.0フォークです。導入手順、GPU別VRAM目安、2025年以降更新なしの状況、NeoとreForgeを解説します。
- Stable Diffusion WebUI Forgeは、無料のオープンソース(AGPL-3.0)のローカル画像生成Webアプリで、ControlNetの作者lllyasvielが作ったAUTOMATIC1111のStable Diffusion WebUIのフォークです。GPUメモリの扱いを推論の高速化とVRAM使用量の削減を目指して作り直し、ControlNet、LoRA、Fluxを標準で備え、有料プランはありません。2025年7月31日以降更新がなく、メンテナンスされていない可能性があります。
- Forgeのフォーク：Neo、Classic、reForge
- Stable Diffusion WebUI Forgeは、ControlNetの作者lllyasviel氏によるAUTOMATIC1111 Stable Diffusion WebUIの無料・オープンソース（AGPL-3.0）フォークで、高速推論と低VRAM消費を目指してGPUメモリ管理を再構築しつつ、元のWebUIの拡張機能の多くに引き続き対応しています。
- Forgeは、AUTOMATIC1111 WebUIでおなじみかもしれないStable Diffusionの画像生成Webアプリを、内部から作り直したもので、同じ画像をより高速に、より少ないグラフィックカードメモリで生成することを目指しています。インストール方法は同じで、Windows向けのワンクリックパッケージか、手動でのクローン＋スクリプトによるセットアップのいずれかです。元のWebUIの拡張機能やチェックポイントの多くはForgeでも動作しますが、互換性は保証されていません。
- フォーク： READMEによると、Forge Neoは新しいForge系列を引き継いでいます(2026年12月11日にリリース2.34)。Forge Classicは重大なバグ修正のみで、reForgeは別のフォークです(フォークの節を参照)
- ベースバージョン： READMEによると、ForgeはSD-WebUI 1.10.1がベースで、これはAUTOMATIC1111の最新リリース(v1.10.1)と同じバージョンです
- ForgeのNEWS.mdには、2025年3月ごろを目標(代替期限は2025年6月)としたGradio 5への移行予定が記載されていましたが、READMEは今もGradio 4のガイドを案内しており、本レビューでは移行が完了した確認は取れませんでした。リポジトリはアーカイブされておらず公開されたままで、GitHubスターは約${ST.ja('stable-diffusion-forge', 'bare')}、フォークは約1,700、オープンなIssueは1,100件超ですが、2025年7月31日以降コミットがないため、活発な開発が続いていると想定しないでください。現在の状態は[リポジトリのコミ
- ForgeのREADMEは、どのコンポーネント（拡散バックエンド、メモリ管理、特定のモデルタイプ）が安定していて、どれがまだ「構築中」とみなされているかを追跡するステータス表を保守しています。プロジェクト自身が一部の領域をまだ発展途上と述べているため、本番作業で特定の機能に依存する前に、[GitHubリポジトリ](https://github.com/lllyasviel/stable-diffusion-webui-forge)でこの表を直接確認してください。この表で最も新しい「Last Test」の日付は2024年9月9日です。
- **GPUメーカー：** READMEのワンクリックパッケージ3種はいずれもCUDAビルドで、READMEにAMDやIntel向けパッケージの記載はありません。Forge NeoのREADMEにはコミュニティ製AMDガイドへのリンクがありますが、対象はForge Neoであり、元のForgeではありません。
- 単一の公式.exeや.dmgインストーラーは存在しません。Windowsユーザーは通常上記のパッケージ版ビルドを使い、macOSとLinuxのユーザーはgit clone＋Python仮想環境というForge構築の方法で、元のAUTOMATIC1111 WebUIと同じパターンでセットアップします。実用的な生成速度のためにはGPUが強く推奨されます。Forge自体は単一の固定VRAM最低要件を文書化しておらず、実際の要件はチェックポイント（標準的なSD 1.5/SDXLか、より大きなFluxファミリーか）と選択する出力解像度によって異なります。独立した公式サイトは見つかりませんでした。リポジト
- Forgeのフォーク：Neo、Classic、reForge
- **READMEによると、Forge Neoは新しいForge系列を引き継いでおり、現在も更新されています。リポジトリには2026年12月11日にリリース2.34があり、2026年12月18日にプッシュがありました(GitHub API)。一方、元のForgeリポジトリは2025年7月31日以降プッシュがありません。** 以下のフォークは、それぞれ別のメンテナーによる独立したプロジェクトです。PromptQuorumは本レビューのためにこれらをインストールも計測もしておらず、情報は各プロジェクトのREADMEとGitHub APIに基づきます。
- 新しいForge系列(Gradio 4.40.0)、新しいモデル対応
- Forge Classic(`classic`ブランチ)
- 旧Forge系列(Gradio 3.41.2)、SD1/SDXLのみ
- ComfyUIバックエンド上のGradio UI(説明より)
- SD-WebUI 1.10.1ベース、Gradio 4
- **Forge Neo：** [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic)の`neo`ブランチから`git clone ... --branch neo`でインストールします。READMEはuvで作成したPython 3.13環境を推奨し、初回起動時に必要なパッケージをインストールし、LinuxとmacOSについてはWikiを案内しています。
- **新しいモデル：** NeoのREADMEには、元のForgeのREADMEに記載のないモデル系列(Qwen-Image、Z-Image、Flux.2 Klein(4Bと9B)、Wan 2.2動画(14B)など)が挙げられています。最新の一覧と各モデルの要件はREADMEで確認してください。
- **既存のモデルフォルダ：** Neoには、AUTOMATIC1111またはComfyUIのインストール先を指す起動オプション(`--forge-ref-a1111-home`、`--forge-ref-comfy-home`)があり、ファイルをコピーせずにそのモデルフォルダを読み込めます。
- **Forge Classic：** 同じリポジトリの`classic`ブランチは、旧Forge系列(Gradio 3.41.2)をSD 1.5とSDXLのチェックポイント専用として保存したものです。READMEによると、重大なバグ修正以外の更新は行われず、代わりにNeoの利用が推奨されています。
- **reForge：** Panchovixの[stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge)はGitHub上で「General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models」と自己説明しており、2026年12月18日にプッシュがありました。同READMEは、Gradio 6への移行後、移植されていない古いサードパーティ製拡張機能の
- **注意点：** NeoのREADMEには、AMD GPUおよびサードパーティ製拡張機能に関するIssueは無視される(原文：「will simply be ignored」)と書かれています。AMD環境や拡張機能中心のワークフローでは、切り替える前に各READMEを確認してください。また、READMEではSD2、SD3、Hypernetworks、DirectML、`bitsandbytes`の対応が削除されたものとして挙げられています。
- **ライセンス：** GitHubでは、Neo/ClassicのリポジトリがAGPL-3.0、reForgeがAGPL-3.0とGPL-3.0のライセンスとして表示されています。フォークを商用利用やネットワークサービスとして使う前に、各LICENSEファイルを確認してください。
- フォークによって、動作する拡張機能、モデル、インストール手順は変わります。本レビューではテストしていません。動作中のForgeを置き換える前に、READMEを比較し、使用中の拡張機能が動くことを確認してください。
- 最新のモデルに対応したForgeのインターフェースを使いたい — まず[フォークの節](#forge-forks)でForge Neoを比較し、AMD GPUとサードパーティ製拡張機能に関するREADME上の制限を確認してください
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — READMEによると新しいForge系列を引き継ぐもので、最近も更新されています。状況、インストール、制限は[フォークの節](#forge-forks)を参照してください。
- いいえ、しかし密接に関連しています。Forgeは、AUTOMATIC1111のStable Diffusion WebUIの上に直接構築されたフォークで、チェックポイント形式や拡張機能APIの多くを引き継ぎつつ、低VRAM消費と高速推論を目指してメモリ管理・モデル実行を担うバックエンドを作り直しています。
- 積極的に開発されているツールを求めるなら、GitHub APIによれば2026年12月17日または18日にいずれもプッシュがあったForge Neo、ComfyUI、InvokeAI、SD.Nextを比較してください。元のAUTOMATIC1111 WebUIも2026年3月2日以降更新がないため、より活発な選択肢ではありません。[AUTOMATIC1111レビュー](/power-local-llm/automatic1111-review)をご覧ください。
- まだ更新されているForgeのフォークはどれですか(Forge Neo、Classic、reForge)?
- Forge NeoとreForgeはどちらも2026年12月18日にGitHubでプッシュがあり、Neoは2026年12月11日にリリース2.34を公開しました。Forge Classicは旧Forge系列のアーカイブで、READMEによると重大なバグ修正のみでNeoが推奨されています。lllyasviel氏の元のリポジトリは2025年7月31日以降プッシュがありません。PromptQuorumはこれらのフォークをテストしていません。
- Stable Diffusion WebUI Forgeはどこからダウンロードできますか?
- 元のForgeは、[GitHubのReleasesページ](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases)でワンクリックの7zパッケージ(Windows、CUDAビルド)として配布されています。展開して`update.bat`、続けて`run.bat`を実行します。Forge Neoは[GitHubリポジトリ](https://github.com/Haoming02/sd-webui-forge-classic)の`neo`ブランチをクローンし、`webui-user.bat`を起動してインストールしま
- AUTOMATIC1111のチェックポイントや拡張機能はForgeで使い回せますか?
- 多くの場合は可能ですが、すべての拡張機能ではありません。ForgeのREADMEには、既存のAUTOMATIC1111のチェックポイントと拡張機能を再利用できる上級者向けインストールが説明されており、内容を理解した上で行うよう注意書きがあります。すべての拡張機能の互換性が保証されるわけではありません。Forge Neoには、AUTOMATIC1111のモデルフォルダを読み込む起動オプション`--forge-ref-a1111-home`もあります。
- Stable Diffusion WebUI Forge、Stable Diffusion Web UI Forge、Forge UI、SD WebUI Forgeは同じものですか?
- はい。名称はStable Diffusion WebUI Forge、Stable Diffusion Web UI Forge、SD WebUI Forge、webui-forge、単にForgeなど複数の書き方がありますが、いずれもlllyasvielのリポジトリ(AUTOMATIC1111 WebUIのフォーク)を指します。Forge Neo、Forge Classic、reForgeは別のフォークであり、元のForgeの別名ではありません。
- https://github.com/Haoming02/sd-webui-forge-classic
- NeoとClassicブランチのリポジトリ。README、インストール手順、リリース一覧があります。
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- reForgeフォークのリポジトリ。説明とライセンス情報があります。
- /images/stable-diffusion-forge-review-hero-zh.webp
- Stable Diffusion WebUI Forge评测：AUTOMATIC1111分支
- Stable Diffusion WebUI Forge是AUTOMATIC1111的AGPL-3.0分支。含安装步骤、按显卡划分的VRAM参考、2025年以来无更新的状态，以及 Neo、reForge 分支。
- Stable Diffusion WebUI Forge 是一款免费开源（AGPL-3.0）的本地图像生成网页应用，是 ControlNet 作者 lllyasviel 基于 AUTOMATIC1111 的 Stable Diffusion WebUI 创建的分支。它重构了 GPU 内存管理，目标是更快的推理和更低的显存占用，内置 ControlNet、LoRA 和 Flux 支持，没有付费层级。它自 2025 年 7 月 31 日起没有更新，可能已无人维护。
- Forge 分支：Neo、Classic 与 reForge
- Stable Diffusion WebUI Forge是ControlNet作者lllyasviel开发的AUTOMATIC1111 Stable Diffusion WebUI的免费开源（AGPL-3.0）分支，重新设计了GPU显存管理，目标是更快推理和更低显存占用，同时沿用了原版WebUI的大部分扩展支持。
- Forge本质上是你可能通过AUTOMATIC1111 WebUI了解过的那款Stable Diffusion图像生成Web应用，只是在底层被重新构建，目标是在生成相同图像时运行更快、占用更少的显卡显存。安装方式相同——可以使用Windows一键安装包，也可以手动克隆仓库并运行脚本——原版WebUI的许多扩展和模型文件在Forge中同样可用，但不保证完全兼容。
- 分支： 据其 README，Forge Neo 延续较新的 Forge 版本线（2026 年 12 月 11 日发布 2.34）；Forge Classic 只接收关键错误修复；reForge 是另一个独立分支（见分支一节）
- 基础版本： 据 README，Forge 基于 SD-WebUI 1.10.1，与 AUTOMATIC1111 的最新发布版本（v1.10.1）相同
- Forge 自己的 NEWS.md 记录了迁移到 Gradio 5 的计划，原定于 2025 年 3 月前后，备选时间为 2025 年 6 月；README 仍指向 Gradio 4 的指南，本评测也没有找到迁移已完成的确认。仓库没有被归档，仍公开可见，约有 ${ST.zh('stable-diffusion-forge', 'bare')} 个 GitHub star、约 1,700 个 fork 和 1,100 多个未解决的 issue——但自 2025 年 7 月 31 日起没有提交，请不要假设仍在积极开发。请查看[仓库的提交历史](https://github.com/lllyasvi
- Forge自己的README维护着一张状态表，追踪哪些组件（扩散后端、显存管理、特定模型类型）被认为是稳定的，哪些仍"在建设中"。在依赖某个特定功能进行生产工作之前，请直接在[GitHub仓库](https://github.com/lllyasviel/stable-diffusion-webui-forge)中查看该表，因为项目本身也说明部分领域仍在演进中。该表中最新的“Last Test”日期是 2024 年 9 月 9 日。
- **显卡厂商：** README 中的三个一键包都是 CUDA 构建，README 未记载 AMD 或 Intel 的安装包；Forge Neo 的 README 链接了一份社区 AMD 指南，但该指南针对 Forge Neo，而不是原版 Forge。
- 目前没有单一的官方.exe或.dmg安装程序——Windows用户通常使用上述打包版本，而macOS和Linux用户则通过克隆仓库加Python虚拟环境的方式来搭建Forge，这与原版AUTOMATIC1111 WebUI所采用的模式相同。为了获得实用的生成速度，强烈建议使用GPU；Forge本身并未记录单一固定的显存下限，实际需求取决于所加载的模型文件（标准SD 1.5/SDXL还是更大的Flux系列）以及你选择的输出分辨率。我们没有找到单独的官方网站：该仓库未列出主页，因此请从[GitHub](https://github.com/lllyasviel/stable-diffusion-w
- Forge 分支：Neo、Classic 与 reForge
- **据其 README，Forge Neo 延续较新的 Forge 版本线，目前仍在更新：其仓库在 2026 年 12 月 11 日发布了 2.34，并在 2026 年 12 月 18 日有推送（GitHub API）；而原始 Forge 仓库自 2025 年 7 月 31 日起没有推送。** 下列分支都是由各自维护者运营的独立项目。PromptQuorum 没有为本评测安装或测试它们；相关信息来自各项目的 README 和 GitHub API。
- 较新的 Forge 线（Gradio 4.40.0），支持较新模型
- Forge Classic（`classic` 分支）
- 较旧的 Forge 线（Gradio 3.41.2），仅 SD1/SDXL
- ComfyUI 后端上的 Gradio 界面（据描述）
- 基于 SD-WebUI 1.10.1；Gradio 4
- **Forge Neo：** 从 [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) 的 `neo` 分支用 `git clone ... --branch neo` 安装；README 推荐使用 uv 创建 Python 3.13 环境，首次启动时安装依赖，并为 Linux 和 macOS 用户指向其 Wiki。
- **较新的模型：** Neo 的 README 列出了原始 Forge README 没有提到的模型系列，包括 Qwen-Image、Z-Image、Flux.2 Klein（4B 和 9B）以及 Wan 2.2 视频（14B）；当前列表和各模型的要求请查看其 README。
- **沿用已有的模型文件夹：** Neo 提供启动参数（`--forge-ref-a1111-home`、`--forge-ref-comfy-home`），可指向 AUTOMATIC1111 或 ComfyUI 的安装目录，无需复制文件即可加载其模型文件夹。
- **Forge Classic：** 同一仓库的 `classic` 分支存档了较旧的 Forge 版本线（Gradio 3.41.2），只支持 SD 1.5 和 SDXL 检查点；其 README 称除关键错误修复外不再更新，并建议改用 Neo。
- **reForge：** Panchovix 的 [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge) 在 GitHub 上的自我描述为“General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models”，并在 2026 年 12 月 18 日有推送。其 README 还提醒：迁移到 Gradio 6 后，部分未经移植的旧版第三方扩展可能无
- **需要了解的限制：** Neo 的 README 写明，涉及 AMD GPU 和第三方扩展的 issue 会被忽略（原文：“will simply be ignored”）；使用 AMD 显卡或大量依赖扩展的工作流，切换前应先阅读各自的 README。README 还将 SD2、SD3、Hypernetworks、DirectML 和 `bitsandbytes` 支持列为已移除。
- **许可证：** GitHub 显示 Neo/Classic 仓库为 AGPL-3.0，reForge 带有 AGPL-3.0 和 GPL-3.0 许可证；在商业使用某个分支或将其作为网络服务运行之前，请阅读各自的 LICENSE 文件。
- 这些分支会改变哪些扩展、模型和安装步骤可用，而本评测没有测试过它们。替换正常运行的 Forge 之前，请对比各自的 README，并确认你的扩展能够运行。
- 你想要带有较新模型支持的 Forge 界面：请先在[分支一节](#forge-forks)中比较 Forge Neo，并阅读其 README 中关于 AMD GPU 和第三方扩展的限制
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — 据其 README，延续较新的 Forge 版本线，近期仍有更新；状态、安装和限制见[分支一节](#forge-forks)。
- 不是，但两者关系密切。Forge是直接构建在AUTOMATIC1111的Stable Diffusion WebUI之上的一个分支，复用了其大部分模型文件格式和扩展API，同时重构了负责显存管理和模型执行的后端，目标是更低的显存占用和更快的推理速度。
- 如果想要仍在积极开发的工具，请比较 Forge Neo、ComfyUI、InvokeAI 和 SD.Next，根据 GitHub API，它们都在 2026 年 12 月 17 日或 18 日有推送。原版 AUTOMATIC1111 WebUI 自 2026 年 3 月 2 日起也没有更新，因此同样不是更活跃的选择；请参阅 [AUTOMATIC1111 评测](/power-local-llm/automatic1111-review)。
- 哪个 Forge 分支仍在更新：Forge Neo、Classic 还是 reForge？
- Forge Neo 和 reForge 都在 2026 年 12 月 18 日有 GitHub 推送，Neo 还在 2026 年 12 月 11 日发布了 2.34。Forge Classic 存档较旧的 Forge 版本线，其 README 称只接收关键错误修复并建议使用 Neo。lllyasviel 的原始仓库自 2025 年 7 月 31 日起没有推送。PromptQuorum 没有测试这些分支。
- 在哪里下载 Stable Diffusion WebUI Forge？
- 原始 Forge 以一键 7z 包（Windows、CUDA 构建）的形式发布在其 [GitHub Releases 页面](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases)：解压后先运行 `update.bat`，再运行 `run.bat`。Forge Neo 的安装方式是克隆其 [GitHub 仓库](https://github.com/Haoming02/sd-webui-forge-classic)的 `neo` 分支并启动 `webui-user.bat`；当前步骤请见其 README。
- 我能在 Forge 中沿用 AUTOMATIC1111 的检查点和扩展吗？
- 很多情况下可以，但并非每个扩展都行。Forge 的 README 介绍了一种高级安装方式，可以复用现有 AUTOMATIC1111 安装中的检查点和扩展，同时提醒你需要清楚自己在做什么；并不保证每个扩展都兼容。Forge Neo 还提供启动参数 `--forge-ref-a1111-home`，用于加载某个 AUTOMATIC1111 安装的模型文件夹。
- Stable Diffusion WebUI Forge、Stable Diffusion Web UI Forge、Forge UI 和 SD WebUI Forge 是同一个东西吗？
- 是的。这个名称有多种写法——Stable Diffusion WebUI Forge、Stable Diffusion Web UI Forge、SD WebUI Forge、webui-forge 或直接叫 Forge——它们指的都是 lllyasviel 的仓库，即 AUTOMATIC1111 WebUI 的一个分支。Forge Neo、Forge Classic 和 reForge 是独立的分支，不是原版的别名。
- https://github.com/Haoming02/sd-webui-forge-classic
- GitHub 上的 Forge Neo 与 Classic
- Neo 与 Classic 分支的仓库，含 README、安装步骤和发布列表。
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- reForge 分支的仓库，含项目描述和许可证信息。
- /images/stable-diffusion-forge-review-hero-es.webp
- Stable Diffusion WebUI Forge, análisis: el fork de AUTOMATIC1111
- Stable Diffusion WebUI Forge es un fork libre de AUTOMATIC1111 (AGPL-3.0): instalación, VRAM según la GPU, sin actualizar desde 2025, forks Neo, reForge.
- Stable Diffusion WebUI Forge es una aplicación web local de generación de imágenes, gratuita y open source (AGPL-3.0): un fork de Stable Diffusion WebUI de AUTOMATIC1111 creado por lllyasviel, el creador de ControlNet. Reconstruye la gestión de memoria de la GPU con el objetivo de una inferencia más
- Forks de Forge: Neo, Classic y reForge
- Stable Diffusion WebUI Forge es un fork gratuito y de código abierto (AGPL-3.0) de la WebUI de Stable Diffusion de AUTOMATIC1111, creado por lllyasviel, creador de ControlNet, que reformula la gestión de memoria de la GPU con el objetivo de lograr una inferencia más rápida y menos uso de VRAM, conse
- Forge es esencialmente la misma aplicación web de generación de imágenes de Stable Diffusion que quizá conozcas de la WebUI de AUTOMATIC1111, pero reconstruida por dentro con el objetivo de funcionar más rápido y necesitar menos memoria de la tarjeta gráfica para generar la misma imagen. Se instala 
- Forks: según su README, Forge Neo continúa la línea más reciente de Forge (versión 2.34 el 11 de diciembre de 2026); Forge Classic solo recibe correcciones críticas; reForge es un fork aparte (consulta la sección de forks)
- Versión base: según su README, Forge se basa en SD-WebUI 1.10.1, la misma versión que la última versión de AUTOMATIC1111 (v1.10.1)
- El NEWS.md de Forge documentaba una migración prevista a Gradio 5, con objetivo hacia marzo de 2025 y fecha alternativa en junio de 2025; el README sigue apuntando a una guía de Gradio 4 y esta reseña no encontró confirmación de que la migración se haya completado. El repositorio no está archivado y
- El propio README de Forge mantiene una tabla de estado que hace seguimiento de qué componentes (backends de difusión, gestión de memoria, tipos de modelo específicos) se consideran estables frente a los que aún están "en construcción" — consulta esa tabla directamente en el [repositorio de GitHub](h
- **Fabricante de la GPU:** los tres paquetes de un clic del README son compilaciones CUDA, y el README no documenta ningún paquete para AMD o Intel; el README de Forge Neo enlaza una guía comunitaria para AMD, que trata de Forge Neo y no del Forge original.
- No existe un único instalador oficial .exe o .dmg — los usuarios de Windows suelen usar la compilación empaquetada anterior, mientras que los usuarios de macOS y Linux configuran Forge clonando el repositorio con Git y creando un entorno virtual de Python, el mismo patrón que usa la WebUI original d
- Backend UNet reconstruido; busca menos VRAM y más rapidez
- Forks de Forge: Neo, Classic y reForge
- **Según su README, Forge Neo continúa la línea más reciente de Forge, y sigue actualizándose: su repositorio publicó la versión 2.34 el 11 de diciembre de 2026 y recibió un push el 18 de diciembre de 2026 (API de GitHub), mientras que el repositorio original de Forge no recibe ningún push desde el 3
- Versión 2.34 el 11 de diciembre de 2026
- Línea reciente de Forge (Gradio 4.40.0), modelos nuevos
- Forge Classic (rama `classic`)
- Solo correcciones críticas (README)
- Línea antigua de Forge (Gradio 3.41.2), solo SD1/SDXL
- Push el 18 de diciembre de 2026
- Interfaz Gradio sobre backend ComfyUI (según su descripción)
- Sin push desde el 31 de julio de 2025
- Base SD-WebUI 1.10.1; Gradio 4
- **Forge Neo:** se instala desde la rama `neo` de [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) con `git clone ... --branch neo`; el README recomienda un entorno de Python 3.13 creado con uv, instala los requisitos en el primer arranque y remite a los usuario
- **Modelos más recientes:** el README de Neo enumera familias de modelos que el README del Forge original no menciona, como Qwen-Image, Z-Image, Flux.2 Klein (4B y 9B) y el vídeo Wan 2.2 (14B); consulta su README para ver la lista actual y los requisitos de cada modelo.
- **Carpetas de modelos existentes:** Neo tiene opciones de arranque (`--forge-ref-a1111-home`, `--forge-ref-comfy-home`) que apuntan a una instalación de AUTOMATIC1111 o ComfyUI, de modo que puedes cargar sus carpetas de modelos sin copiar archivos.
- **Forge Classic:** la rama `classic` del mismo repositorio archiva la línea antigua de Forge (Gradio 3.41.2) solo para checkpoints SD 1.5 y SDXL; su README dice que ya no recibirá actualizaciones salvo correcciones críticas y recomienda Neo en su lugar.
- **reForge:** [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge), de Panchovix, se describe en GitHub como «General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models» y recibió un push el 18 de diciembre de 2026. Su READM
- **Límites que conviene conocer:** el README de Neo indica que las issues sobre GPU de AMD y extensiones de terceros se ignorarán (en el original: «will simply be ignored»); quien use AMD o flujos con muchas extensiones debería leer cada README antes de cambiar. El README también indica que se han el
- **Licencias:** GitHub muestra el repositorio de Neo y Classic como AGPL-3.0 y reForge con licencias AGPL-3.0 y GPL-3.0; lee cada archivo LICENSE antes de usar un fork de forma comercial o como servicio en red.
- Los forks cambian qué extensiones, modelos y pasos de instalación funcionan, y esta reseña no los ha probado. Compara los README y comprueba que tus extensiones funcionan antes de reemplazar una instalación de Forge que ya te sirve.
- Quieres la interfaz de Forge con soporte de modelos actual: compara primero Forge Neo en la [sección de forks](#forge-forks) y lee las limitaciones de su README sobre GPU de AMD y extensiones de terceros
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — según su README, una continuación de la línea más reciente de Forge, con actualizaciones recientes; consulta la [sección de forks](#forge-forks) para ver el estado, la instalación y los límites.
- No, pero están estrechamente relacionados. Forge es un fork construido directamente sobre la WebUI de Stable Diffusion de AUTOMATIC1111, que reutiliza gran parte de su formato de checkpoint y su API de extensiones, a la vez que reconstruye el backend que gestiona la memoria de la GPU y la ejecución 
- Si quieres herramientas con desarrollo activo, compara Forge Neo, ComfyUI, InvokeAI y SD.Next, que según la API de GitHub tuvieron pushes el 17 o el 18 de diciembre de 2026. La WebUI original de AUTOMATIC1111 no recibe actualizaciones desde el 2 de marzo de 2026, así que tampoco es una opción más ac
- ¿Qué fork de Forge sigue actualizándose: Forge Neo, Classic o reForge?
- Forge Neo y reForge recibieron pushes en GitHub el 18 de diciembre de 2026, y Neo publicó la versión 2.34 el 11 de diciembre de 2026. Forge Classic archiva la línea antigua de Forge; su README dice que solo recibe correcciones críticas y recomienda Neo. El repositorio original de lllyasviel no recib
- ¿Dónde descargo Stable Diffusion WebUI Forge?
- El Forge original se distribuye como paquetes 7z de un clic (Windows, compilaciones CUDA) en su [página de GitHub Releases](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases): extrae, ejecuta `update.bat` y después `run.bat`. Forge Neo se instala clonando la rama `neo` de su [repos
- ¿Puedo reutilizar mis checkpoints y extensiones de AUTOMATIC1111 en Forge?
- A menudo, pero no con todas las extensiones. El README de Forge describe una instalación avanzada que permite reutilizar los checkpoints y las extensiones de una instalación existente de AUTOMATIC1111, con la advertencia de que debes saber lo que haces; la compatibilidad no está garantizada para tod
- ¿Son lo mismo Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, Forge UI y SD WebUI Forge?
- Sí. El nombre se escribe de varias formas — Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, SD WebUI Forge, webui-forge o simplemente Forge — y todas se refieren al repositorio de lllyasviel, un fork de la WebUI de AUTOMATIC1111. Forge Neo, Forge Classic y reForge son forks distintos, n
- https://github.com/Haoming02/sd-webui-forge-classic
- Forge Neo y Classic en GitHub
- Repositorio de las ramas Neo y Classic con README, pasos de instalación y lista de versiones.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- Repositorio del fork reForge con su descripción y la información de licencia.
- /images/stable-diffusion-forge-review-hero-pt.webp
- Stable Diffusion WebUI Forge: análise do fork do AUTOMATIC1111
- Stable Diffusion WebUI Forge é um fork livre do AUTOMATIC1111 (AGPL-3.0): instalação, VRAM por GPU, sem atualização desde 2025, forks Neo e reForge.
- O Stable Diffusion WebUI Forge é um aplicativo web local de geração de imagens, gratuito e open source (AGPL-3.0): um fork do Stable Diffusion WebUI do AUTOMATIC1111 criado por lllyasviel, o criador do ControlNet. Ele reconstrói o gerenciamento de memória da GPU com o objetivo de inferência mais ráp
- Forks do Forge: Neo, Classic e reForge
- Stable Diffusion WebUI Forge é um fork gratuito e de código aberto (AGPL-3.0) da WebUI de Stable Diffusion do AUTOMATIC1111, criado por lllyasviel, criador do ControlNet, que reformula o gerenciamento de memória da GPU com o objetivo de inferência mais rápida e menos uso de VRAM, mantendo boa parte 
- O Forge é basicamente o mesmo aplicativo web de geração de imagens com Stable Diffusion que você talvez conheça da WebUI AUTOMATIC1111, reconstruído por baixo dos panos com o objetivo de rodar mais rápido e usar menos memória da placa de vídeo para gerar a mesma imagem. A instalação funciona do mesm
- Forks: segundo o README, o Forge Neo continua a linha mais recente do Forge (versão 2.34 em 11 de dezembro de 2026); o Forge Classic só recebe correções críticas; o reForge é um fork separado (veja a seção sobre forks)
- Versão base: segundo o README, o Forge é baseado no SD-WebUI 1.10.1, a mesma versão da última versão do AUTOMATIC1111 (v1.10.1)
- O NEWS.md do Forge documentava uma migração planejada para o Gradio 5, prevista para cerca de março de 2025 com data alternativa em junho de 2025; o README ainda aponta para um guia do Gradio 4 e esta análise não encontrou confirmação de que a migração tenha sido concluída. O repositório não está ar
- O próprio README do Forge mantém uma tabela de status que acompanha quais componentes (backends de difusão, gerenciamento de memória, tipos específicos de modelo) são considerados estáveis versus os que ainda estão "em construção" — confira essa tabela diretamente no [repositório do GitHub](https://
- **Fabricante da GPU:** os três pacotes de um clique do README são builds CUDA, e o README não documenta nenhum pacote para AMD ou Intel; o README do Forge Neo traz o link de um guia da comunidade para AMD, que trata do Forge Neo e não do Forge original.
- Não existe um único instalador oficial .exe ou .dmg — usuários de Windows costumam usar o build empacotado acima, enquanto usuários de macOS e Linux configuram o Forge via clonagem do repositório mais ambiente virtual Python, o mesmo padrão usado pela WebUI original do AUTOMATIC1111. Uma GPU é forte
- Backend UNet reconstruído; visa menos VRAM e mais rapidez
- Forks do Forge: Neo, Classic e reForge
- **Segundo o README, o Forge Neo continua a linha mais recente do Forge, e segue sendo atualizado: o repositório publicou a versão 2.34 em 11 de dezembro de 2026 e recebeu um push em 18 de dezembro de 2026 (API do GitHub), enquanto o repositório original do Forge não recebe nenhum push desde 31 de ju
- Versão 2.34 em 11 de dezembro de 2026
- Linha recente do Forge (Gradio 4.40.0), modelos novos
- Forge Classic (branch `classic`)
- Só correções críticas (README)
- Linha antiga do Forge (Gradio 3.41.2), só SD1/SDXL
- Push em 18 de dezembro de 2026
- Interface Gradio sobre backend ComfyUI (pela descrição)
- Sem push desde 31 de julho de 2025
- Base SD-WebUI 1.10.1; Gradio 4
- **Forge Neo:** é instalado a partir da branch `neo` de [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) com `git clone ... --branch neo`; o README recomenda um ambiente Python 3.13 criado com uv, instala os requisitos na primeira execução e remete os usuários d
- **Modelos mais recentes:** o README do Neo lista famílias de modelos que o README do Forge original não menciona, como Qwen-Image, Z-Image, Flux.2 Klein (4B e 9B) e o vídeo Wan 2.2 (14B); consulte o README para ver a lista atual e os requisitos de cada modelo.
- **Pastas de modelos existentes:** o Neo tem opções de inicialização (`--forge-ref-a1111-home`, `--forge-ref-comfy-home`) que apontam para uma instalação do AUTOMATIC1111 ou do ComfyUI, para que você carregue as pastas de modelos dela sem copiar arquivos.
- **Forge Classic:** a branch `classic` do mesmo repositório arquiva a linha antiga do Forge (Gradio 3.41.2) só para checkpoints SD 1.5 e SDXL; o README diz que ela não receberá mais atualizações além de correções críticas e recomenda o Neo.
- **reForge:** o [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge), de Panchovix, descreve-se no GitHub como «General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models» e recebeu um push em 18 de dezembro de 2026. O READM
- **Limites a conhecer:** o README do Neo informa que issues sobre GPUs AMD e extensões de terceiros serão ignoradas (no original: «will simply be ignored»); quem usa AMD ou fluxos com muitas extensões deve ler cada README antes de trocar. O README também lista como removido o suporte a SD2, SD3, Hype
- **Licenças:** o GitHub mostra o repositório do Neo e do Classic como AGPL-3.0 e o reForge com as licenças AGPL-3.0 e GPL-3.0; leia cada arquivo LICENSE antes de usar um fork comercialmente ou como serviço de rede.
- Os forks mudam quais extensões, modelos e etapas de instalação funcionam, e esta análise não os testou. Compare os READMEs e confirme que suas extensões funcionam antes de substituir uma instalação do Forge que já funciona.
- Você quer a interface do Forge com suporte atual a modelos: compare primeiro o Forge Neo na [seção sobre forks](#forge-forks) e leia as limitações do README sobre GPUs AMD e extensões de terceiros
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — segundo o README, uma continuação da linha mais recente do Forge, com atualizações recentes; veja a [seção sobre forks](#forge-forks) para status, instalação e limites.
- Não, mas os dois estão intimamente relacionados. O Forge é um fork construído diretamente sobre a WebUI de Stable Diffusion do AUTOMATIC1111, reaproveitando boa parte do seu formato de checkpoint e da API de extensões, ao mesmo tempo em que reconstrói o backend de gerenciamento de memória e execução
- Se você quer ferramentas com desenvolvimento ativo, compare Forge Neo, ComfyUI, InvokeAI e SD.Next, que, segundo a API do GitHub, tiveram pushes em 17 ou 18 de dezembro de 2026. A WebUI original do AUTOMATIC1111 não recebe atualizações desde 2 de março de 2026, então também não é uma opção mais ativ
- Qual fork do Forge ainda é atualizado: Forge Neo, Classic ou reForge?
- O Forge Neo e o reForge tiveram pushes no GitHub em 18 de dezembro de 2026, e o Neo publicou a versão 2.34 em 11 de dezembro de 2026. O Forge Classic arquiva a linha antiga do Forge; o README diz que ele só recebe correções críticas e recomenda o Neo. O repositório original de lllyasviel não recebe 
- Onde baixo o Stable Diffusion WebUI Forge?
- O Forge original é distribuído em pacotes 7z de um clique (Windows, builds CUDA) na [página de Releases do GitHub](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases): extraia, execute `update.bat` e depois `run.bat`. O Forge Neo é instalado clonando a branch `neo` do seu [repositór
- Posso reutilizar meus checkpoints e extensões do AUTOMATIC1111 no Forge?
- Muitas vezes, mas não com todas as extensões. O README do Forge descreve uma instalação avançada que permite reutilizar os checkpoints e as extensões de uma instalação existente do AUTOMATIC1111, com o aviso de que você deve saber o que está fazendo; a compatibilidade não é garantida para todas as e
- Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, Forge UI e SD WebUI Forge são a mesma coisa?
- Sim. O nome é escrito de várias formas — Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, SD WebUI Forge, webui-forge ou apenas Forge — e todas se referem ao repositório de lllyasviel, um fork da WebUI do AUTOMATIC1111. Forge Neo, Forge Classic e reForge são forks separados, não outros n
- https://github.com/Haoming02/sd-webui-forge-classic
- Forge Neo e Classic no GitHub
- Repositório das branches Neo e Classic com README, etapas de instalação e lista de versões.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- Repositório do fork reForge com sua descrição e informações de licença.
- /images/stable-diffusion-forge-review-hero-ar.webp
- مراجعة Stable Diffusion WebUI Forge: نسخة متفرعة من AUTOMATIC1111
- Stable Diffusion WebUI Forge فرع مجاني من AUTOMATIC1111 برخصة AGPL-3.0. خطوات التثبيت وVRAM حسب GPU، ولا تحديث منذ 2025، مع فرعي Neo وreForge.
- Stable Diffusion WebUI Forge تطبيق ويب محلي مجاني ومفتوح المصدر (AGPL-3.0) لتوليد الصور، وهو نسخة متفرعة من Stable Diffusion WebUI الخاصة بـ AUTOMATIC1111 طوّرها lllyasviel، مبتكر ControlNet. يعيد بناء إدارة ذاكرة المعالج الرسومي بهدف استدلال أسرع واستهلاك أقل لذاكرة الفيديو، ويضم ControlNet وLoRA و
- فروع Forge: Neo وClassic وreForge
- Stable Diffusion WebUI Forge هو نسخة مشتقة مجانية ومفتوحة المصدر (AGPL-3.0) من واجهة Stable Diffusion الخاصة بـ AUTOMATIC1111، طوّرها lllyasviel مبتكر ControlNet، وتعيد هيكلة إدارة ذاكرة معالج الرسومات بهدف تحقيق استدلال أسرع واستهلاك أقل لذاكرة الفيديو مع الاحتفاظ بجزء كبير من دعم إضافات الواجهة ال
- Forge هو في جوهره نفس تطبيق ويب توليد الصور الخاص بـ Stable Diffusion الذي قد تعرفه من واجهة AUTOMATIC1111، لكن تمت إعادة بنائه من الداخل بهدف أن يعمل بشكل أسرع ويحتاج إلى ذاكرة أقل من بطاقة الرسومات لإنتاج نفس الصورة. طريقة التثبيت هي نفسها — إما حزمة تثبيت بنقرة واحدة لنظام Windows، أو إعداد يدوي 
- الفروع: بحسب README الخاص به، يواصل Forge Neo خط Forge الأحدث (الإصدار 2.34 في 11 ديسمبر 2026)؛ أما Forge Classic فيتلقى إصلاحات الأخطاء الحرجة فقط؛ وreForge فرع منفصل (راجع قسم الفروع)
- الإصدار الأساسي: بحسب README، يستند Forge إلى SD-WebUI 1.10.1، وهو الإصدار نفسه لأحدث إصدار من AUTOMATIC1111 (v1.10.1)
- وثّق ملف NEWS.md الخاص بـ Forge خطة للانتقال إلى Gradio 5، كان مستهدفًا نحو مارس 2025 مع موعد بديل في يونيو 2025؛ وما زال README يشير إلى دليل Gradio 4، ولم تجد هذه المراجعة تأكيدًا بأن الانتقال اكتمل. المستودع غير مؤرشف وما زال مدرجًا علنًا، بنحو ${ST.ar('stable-diffusion-forge', 'bare')} نجمة على 
- يحتفظ ملف README الخاص بـ Forge بجدول حالة يتتبّع المكونات (خلفيات الانتشار، وإدارة الذاكرة، وأنواع النماذج المحددة) التي تُعتبر مستقرة مقابل تلك التي لا تزال "قيد الإنشاء" — تحقق من هذا الجدول مباشرة في [مستودع GitHub](https://github.com/lllyasviel/stable-diffusion-webui-forge) قبل الاعتماد على ميز
- **مُصنِّع GPU:** الحزم الثلاث ذات النقرة الواحدة في README كلها إصدارات CUDA، ولا يوثّق README أي حزمة لـ AMD أو Intel؛ ويتضمن README الخاص بـ Forge Neo رابطًا لدليل AMD مجتمعي يخص Forge Neo وليس Forge الأصلي.
- لا يوجد برنامج تثبيت رسمي واحد بصيغة .exe أو .dmg — يستخدم مستخدمو Windows عادة النسخة المعبّأة أعلاه، بينما يقوم مستخدمو macOS وLinux بإعداد Forge عبر استنساخ Git مع بيئة Python افتراضية، وهو نفس النمط الذي تستخدمه واجهة AUTOMATIC1111 الأصلية. يُنصح بشدة باستخدام معالج رسومات لتحقيق سرعة توليد عملي
- خلفية UNet معاد بناؤها؛ الهدف ذاكرة أقل وسرعة أكبر
- فروع Forge: Neo وClassic وreForge
- **بحسب README الخاص به، يواصل Forge Neo خط Forge الأحدث، وما زال يُحدَّث: نشر مستودعه الإصدار 2.34 في 11 ديسمبر 2026 وتلقّى دفعة تعديلات في 18 ديسمبر 2026 (واجهة GitHub البرمجية)، بينما لم يتلقَّ مستودع Forge الأصلي أي دفعة تعديلات منذ 31 يوليو 2025.** الفروع التالية مشاريع مستقلة لكل منها مشرفوه. ل
- الإصدار 2.34 في 11 ديسمبر 2026
- خط Forge الأحدث (Gradio 4.40.0) ونماذج أحدث
- Forge Classic (الفرع `classic`)
- إصلاحات الأخطاء الحرجة فقط (README)
- خط Forge الأقدم (Gradio 3.41.2) وSD1/SDXL فقط
- دفعة تعديلات في 18 ديسمبر 2026
- واجهة Gradio فوق خلفية ComfyUI (بحسب الوصف)
- لا دفعات منذ 31 يوليو 2025
- يستند إلى SD-WebUI 1.10.1؛ Gradio 4
- **Forge Neo:** يُثبَّت من الفرع `neo` في [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic) بالأمر `git clone ... --branch neo`؛ ويوصي README ببيئة Python 3.13 تُنشأ باستخدام uv، ويثبّت المتطلبات عند أول تشغيل، ويحيل مستخدمي Linux وmacOS إلى الويكي الخاص به.
- **نماذج أحدث:** يسرد README الخاص بـ Neo عائلات نماذج لا يذكرها README الخاص بـ Forge الأصلي، منها Qwen-Image وZ-Image وFlux.2 Klein (بحجمي 4B و9B) وفيديو Wan 2.2 (14B)؛ راجع README للاطلاع على القائمة الحالية ومتطلبات كل نموذج.
- **مجلدات النماذج الحالية:** يوفّر Neo خيارات تشغيل (`--forge-ref-a1111-home` و`--forge-ref-comfy-home`) تشير إلى تثبيت AUTOMATIC1111 أو ComfyUI، فتحمّل مجلدات النماذج فيه دون نسخ الملفات.
- **Forge Classic:** يؤرشف الفرع `classic` في المستودع نفسه خط Forge الأقدم (Gradio 3.41.2) لنقاط فحص SD 1.5 وSDXL فقط؛ ويذكر README أنه لن يتلقى تحديثات سوى إصلاحات الأخطاء الحرجة ويوصي باستخدام Neo بدلًا منه.
- **reForge:** يصف [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge) من Panchovix نفسه على GitHub بأنه «General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models»، وتلقّى دفعة تعديلات في 18 ديسمبر 2026. كما يحذّر README ا
- **حدود يجب معرفتها:** يذكر README الخاص بـ Neo أن المشكلات المتعلقة بوحدات AMD والإضافات الخارجية سيتم تجاهلها (في النص الأصلي: «will simply be ignored»)؛ لذا على مستخدمي AMD وسير العمل الكثيف الإضافات قراءة README لكل مشروع قبل التحويل. كما يدرج README دعم SD2 وSD3 وHypernetworks وDirectML و`bitsan
- **التراخيص:** يعرض GitHub مستودع Neo وClassic برخصة AGPL-3.0، وreForge برخصتي AGPL-3.0 وGPL-3.0؛ اقرأ ملف LICENSE لكل مشروع قبل استخدام أي فرع تجاريًا أو كخدمة شبكية.
- تغيّر هذه الفروع الإضافات والنماذج وخطوات التثبيت التي تعمل، ولم تختبرها هذه المراجعة. قارن ملفات README وتأكد من عمل إضافاتك قبل استبدال تثبيت Forge يعمل لديك.
- كنت تريد واجهة Forge مع دعم حديث للنماذج: قارن Forge Neo أولًا في [قسم الفروع](#forge-forks)، واقرأ القيود المذكورة في README بشأن وحدات AMD والإضافات الخارجية
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — بحسب README الخاص به، استمرار لخط Forge الأحدث بتحديثات حديثة؛ راجع [قسم الفروع](#forge-forks) للحالة والتثبيت والقيود.
- لا، لكنه مرتبط بها ارتباطًا وثيقًا. Forge هو نسخة مشتقة مبنية مباشرة فوق واجهة Stable Diffusion الخاصة بـ AUTOMATIC1111، وتعيد استخدام جزء كبير من صيغة نقاط التفتيش وواجهة برمجة تطبيقات الإضافات الخاصة بها، بينما تعيد بناء الخلفية المسؤولة عن إدارة الذاكرة وتنفيذ النماذج بهدف تحقيق استهلاك أقل لذاكر
- إن أردت أدوات تُطوَّر بنشاط فقارن Forge Neo وComfyUI وInvokeAI وSD.Next، وقد تلقّت جميعها دفعات تعديلات في 17 أو 18 ديسمبر 2026 بحسب واجهة GitHub البرمجية. أما واجهة AUTOMATIC1111 الأصلية فلم تتلقَّ أي تحديث منذ 2 مارس 2026، فليست أنشط منه؛ انظر [مراجعة AUTOMATIC1111](/power-local-llm/automatic1111-
- أي فرع من Forge ما زال يُحدَّث: Forge Neo أم Classic أم reForge؟
- تلقّى Forge Neo وreForge كلاهما دفعات تعديلات على GitHub في 18 ديسمبر 2026، ونشر Neo الإصدار 2.34 في 11 ديسمبر 2026. يؤرشف Forge Classic خط Forge الأقدم، ويذكر README أنه يتلقى إصلاحات الأخطاء الحرجة فقط ويوصي بـ Neo. ولم يتلقَّ مستودع lllyasviel الأصلي أي دفعة تعديلات منذ 31 يوليو 2025. ولم تختبر P
- من أين أنزّل Stable Diffusion WebUI Forge؟
- يُوزَّع Forge الأصلي في حزم 7z بنقرة واحدة (Windows، إصدارات CUDA) على [صفحة Releases في GitHub](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases): فُكّ الضغط ثم شغّل `update.bat` ثم `run.bat`. ويُثبَّت Forge Neo باستنساخ الفرع `neo` من [مستودعه على GitHub](https://github.com/Haom
- هل يمكنني استخدام نقاط الفحص والإضافات الخاصة بـ AUTOMATIC1111 في Forge؟
- كثيرًا ما يمكن ذلك، لكن ليس مع كل إضافة. يصف README الخاص بـ Forge تثبيتًا متقدمًا يتيح إعادة استخدام نقاط الفحص والإضافات من تثبيت AUTOMATIC1111 موجود، مع تنبيه بأن عليك أن تعرف ما تفعله؛ والتوافق غير مضمون لكل إضافة. ويوفّر Forge Neo أيضًا خيار التشغيل `--forge-ref-a1111-home` لتحميل مجلدات النماذ
- هل Stable Diffusion WebUI Forge وStable Diffusion Web UI Forge وForge UI وSD WebUI Forge شيء واحد؟
- نعم. يُكتب الاسم بصيغ متعددة — Stable Diffusion WebUI Forge وStable Diffusion Web UI Forge وSD WebUI Forge وwebui-forge أو Forge فقط — وكلها تشير إلى مستودع lllyasviel، وهو فرع من واجهة AUTOMATIC1111. أما Forge Neo وForge Classic وreForge فهي فروع منفصلة وليست أسماء أخرى للمشروع الأصلي.
- https://github.com/Haoming02/sd-webui-forge-classic
- Forge Neo وClassic على GitHub
- مستودع الفرعين Neo وClassic مع README وخطوات التثبيت وقائمة الإصدارات.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- مستودع الفرع reForge مع وصفه ومعلومات الرخصة.
- /images/stable-diffusion-forge-review-hero-ko.webp
- Stable Diffusion WebUI Forge 리뷰: AUTOMATIC1111 포크
- Stable Diffusion WebUI Forge([github.com/lllyasviel/stable-diffusion-webui-forge](https://github.com/lllyasviel/stable-diffusion-webui-forge))는 무료 오픈소스 로컬 이미지 생성 웹 앱으로, ControlNet 제작자인 [lllyasviel](https://github.com/lllyasviel)이 [AUTOMATIC1111의 Stable Diffusion WebUI](https://github.com/AUTOMATIC11
- Stable Diffusion WebUI Forge는 AUTOMATIC1111의 AGPL-3.0 포크입니다. 설치 방법, GPU별 VRAM, 2025년 이후 업데이트 없음, Neo·reForge.
- **경고: Stable Diffusion WebUI Forge는 2025년 7월 31일 이후 업데이트가 없으며(최신 GitHub 릴리스 2024년 2월 5일) 유지보수되지 않을 수 있습니다. 사용 전에 확인하시기 바랍니다.** **Forge는 lllyasviel이 만든, 로컬 이미지 생성용 무료 오픈소스(AGPL-3.0) AUTOMATIC1111 WebUI 포크입니다.** 문서화된 최소 VRAM은 없습니다(아래 표 참고).
- Forge 포크: Neo, Classic, reForge
- Stable Diffusion WebUI Forge는 ControlNet 제작자 lllyasviel이 만든 AUTOMATIC1111 Stable Diffusion WebUI의 무료 오픈소스(AGPL-3.0) 포크로, 더 빠른 추론과 더 낮은 VRAM 사용을 목표로 GPU 메모리 관리를 재설계하면서 원본 WebUI의 확장 프로그램 지원 상당 부분을 유지합니다.
- Forge는 AUTOMATIC1111 WebUI에서 익숙할 수도 있는 것과 기본적으로 같은 Stable Diffusion 이미지 생성 웹 앱이지만, 내부적으로 새로 구축되어 같은 이미지를 더 빠르게, 더 적은 그래픽카드 메모리로 생성하는 것을 목표로 합니다. 설치 방법도 동일합니다. Windows용 원클릭 패키지를 사용하거나, 직접 저장소를 클론하고 스크립트를 실행하는 방식입니다. 원본 WebUI의 많은 확장 프로그램과 체크포인트가 Forge에서도 작동하지만 호환성은 보장되지 않습니다.
- 포크: README에 따르면 Forge Neo는 더 새로운 Forge 계열을 이어 가고 있으며(2026년 12월 11일 릴리스 2.34), Forge Classic은 중대한 버그 수정만 받고, reForge는 별도의 포크입니다(포크 섹션 참조)
- 기반 버전: README에 따르면 Forge는 SD-WebUI 1.10.1을 기반으로 하며, 이는 AUTOMATIC1111의 최신 릴리스(v1.10.1)와 같은 버전입니다
- Forge의 NEWS.md에는 2025년 3월경(대체 시점 2025년 6월)을 목표로 한 Gradio 5 이전 계획이 적혀 있었지만, README는 지금도 Gradio 4 가이드를 안내하고 있으며 이 리뷰는 이전이 완료되었다는 확인을 찾지 못했습니다. 저장소는 보관(archived) 처리되지 않고 공개 상태이며, GitHub 스타 약 ${ST.ko('stable-diffusion-forge', 'bare')}개, 포크 약 1,700개, 열린 이슈 1,100건 이상이 있지만, 2025년 7월 31일 이후 커밋이 없으므로 활발한 개발이
- Forge 자체 README는 어떤 구성 요소(디퓨전 백엔드, 메모리 관리, 특정 모델 유형)가 안정적인지, 어떤 것이 여전히 "구축 중"으로 간주되는지 추적하는 상태 표를 관리하고 있습니다. 프로젝트 스스로도 일부 영역을 여전히 발전 중이라고 설명하고 있으므로, 실제 작업에서 특정 기능에 의존하기 전에 [GitHub 저장소](https://github.com/lllyasviel/stable-diffusion-webui-forge)에서 해당 표를 직접 확인하세요. 이 표에서 가장 최근의 "Last Test" 날짜는 2024년 9월 
- **GPU 제조사:** README의 원클릭 패키지 3종은 모두 CUDA 빌드이며, README에는 AMD나 Intel용 패키지가 기재되어 있지 않습니다. Forge Neo의 README에는 커뮤니티 AMD 가이드 링크가 있지만, 이 가이드는 Forge Neo를 다루며 원래 Forge용이 아닙니다.
- 공식 .exe나 .dmg 설치 프로그램은 별도로 존재하지 않습니다. Windows 사용자는 보통 위의 패키지 빌드를 사용하며, macOS와 Linux 사용자는 git clone과 Python 가상 환경을 통해 Forge를 설정합니다. 이는 원본 AUTOMATIC1111 WebUI가 사용하는 것과 동일한 방식입니다. 실용적인 생성 속도를 위해서는 GPU를 강력히 권장합니다. Forge 자체는 단일 고정 VRAM 최소 사양을 문서화하지 않으며, 실제 요구 사항은 로드하는 체크포인트(표준 SD 1.5/SDXL인지, 더 큰 Flux 계열인
- 재구축한 UNet 패칭 백엔드, 낮은 VRAM·빠른 추론 목표
- Forge 포크: Neo, Classic, reForge
- **README에 따르면 Forge Neo는 더 새로운 Forge 계열을 이어 가며, 계속 업데이트되고 있습니다. 저장소에는 2026년 12월 11일에 릴리스 2.34가 있었고 2026년 12월 18일에 푸시가 있었습니다(GitHub API). 반면 원래 Forge 저장소는 2025년 7월 31일 이후 푸시가 없습니다.** 아래 포크는 각자의 유지관리자가 운영하는 별개의 프로젝트입니다. PromptQuorum은 이 리뷰를 위해 이들을 설치하거나 측정하지 않았으며, 정보는 각 프로젝트의 README와 GitHub API에서 가져왔습니
- 더 새로운 Forge 계열(Gradio 4.40.0), 신규 모델
- Forge Classic(`classic` 브랜치)
- 이전 Forge 계열(Gradio 3.41.2), SD1/SDXL 전용
- ComfyUI 백엔드 위의 Gradio UI(설명 기준)
- SD-WebUI 1.10.1 기반, Gradio 4
- **Forge Neo:** [Haoming02/sd-webui-forge-classic](https://github.com/Haoming02/sd-webui-forge-classic)의 `neo` 브랜치를 `git clone ... --branch neo`로 받아 설치합니다. README는 uv로 만든 Python 3.13 환경을 권장하고, 첫 실행 때 필요한 패키지를 설치하며, Linux와 macOS 사용자는 위키를 참고하도록 안내합니다.
- **더 새로운 모델:** Neo의 README에는 원래 Forge의 README에 없는 모델 계열이 나열되어 있으며, Qwen-Image, Z-Image, Flux.2 Klein(4B와 9B), Wan 2.2 비디오(14B) 등이 포함됩니다. 최신 목록과 모델별 요구 사항은 해당 README에서 확인하시기 바랍니다.
- **기존 모델 폴더:** Neo에는 AUTOMATIC1111 또는 ComfyUI 설치 위치를 가리키는 실행 옵션(`--forge-ref-a1111-home`, `--forge-ref-comfy-home`)이 있어, 파일을 복사하지 않고도 해당 설치의 모델 폴더를 불러올 수 있습니다.
- **Forge Classic:** 같은 저장소의 `classic` 브랜치는 이전 Forge 계열(Gradio 3.41.2)을 SD 1.5와 SDXL 체크포인트 전용으로 보관한 것입니다. README에 따르면 중대한 버그 수정 외의 업데이트는 더 이상 없으며 대신 Neo를 권장합니다.
- **reForge:** Panchovix의 [stable-diffusion-webui-reForge](https://github.com/Panchovix/stable-diffusion-webui-reForge)는 GitHub에서 스스로를 "General Diffusion WebUI on a ComfyUI backend and Gradio for image, video, audio, and 3D models"라고 설명하며, 2026년 12월 18일에 푸시가 있었습니다. 또한 README는 Gradio 6으로 전환한 뒤 이식되지 않은 
- **알아 둘 제한:** Neo의 README에는 AMD GPU 및 서드파티 확장에 관한 이슈는 무시된다고 적혀 있습니다(원문: "will simply be ignored"). AMD 사용자나 확장 의존도가 높은 워크플로는 전환하기 전에 각 README를 읽어 보시기 바랍니다. 또한 README는 SD2, SD3, Hypernetworks, DirectML, `bitsandbytes` 지원을 제거된 항목으로 올려 두었습니다.
- **라이선스:** GitHub에는 Neo/Classic 저장소가 AGPL-3.0으로, reForge가 AGPL-3.0과 GPL-3.0 라이선스로 표시됩니다. 포크를 상업적으로 쓰거나 네트워크 서비스로 운영하기 전에 각 LICENSE 파일을 읽으시기 바랍니다.
- 포크마다 동작하는 확장, 모델, 설치 단계가 달라지며, 이 리뷰는 이들을 테스트하지 않았습니다. 잘 동작하는 Forge 설치를 교체하기 전에 README를 비교하고 사용 중인 확장이 동작하는지 확인하시기 바랍니다.
- 최신 모델을 지원하는 Forge 인터페이스를 원하는 경우: 먼저 [포크 섹션](#forge-forks)에서 Forge Neo를 비교하고, AMD GPU와 서드파티 확장에 대한 README의 제한을 확인하시기 바랍니다
- **[Forge Neo](https://github.com/Haoming02/sd-webui-forge-classic)** — README에 따르면 더 새로운 Forge 계열을 이어 가며 최근에도 업데이트되고 있습니다. 상태, 설치, 제한은 [포크 섹션](#forge-forks)을 참고하시기 바랍니다.
- 아니요, 하지만 밀접하게 관련되어 있습니다. Forge는 AUTOMATIC1111의 Stable Diffusion WebUI 위에 직접 구축된 포크로, 체크포인트 형식과 확장 프로그램 API 대부분을 재사용하면서도 GPU 메모리 관리와 모델 실행을 담당하는 백엔드를 더 낮은 VRAM 사용과 더 빠른 추론을 목표로 재구축합니다.
- 활발히 개발되는 도구를 원한다면 GitHub API 기준으로 모두 2026년 12월 17일 또는 18일에 푸시가 있었던 Forge Neo, ComfyUI, InvokeAI, SD.Next를 비교해 보시기 바랍니다. 원본 AUTOMATIC1111 WebUI도 2026년 3월 2일 이후 업데이트가 없어 더 활발한 선택지가 아닙니다. [AUTOMATIC1111 리뷰](/power-local-llm/automatic1111-review)를 참고하십시오.
- 아직 업데이트되는 Forge 포크는 무엇인가요: Forge Neo, Classic, reForge?
- Forge Neo와 reForge는 둘 다 2026년 12월 18일에 GitHub 푸시가 있었고, Neo는 2026년 12월 11일에 릴리스 2.34를 공개했습니다. Forge Classic은 이전 Forge 계열을 보관한 것으로, README에 따르면 중대한 버그 수정만 받으며 Neo를 권장합니다. lllyasviel의 원래 저장소는 2025년 7월 31일 이후 푸시가 없습니다. PromptQuorum은 이 포크들을 테스트하지 않았습니다.
- Stable Diffusion WebUI Forge는 어디에서 내려받나요?
- 원래 Forge는 [GitHub Releases 페이지](https://github.com/lllyasviel/stable-diffusion-webui-forge/releases)에서 원클릭 7z 패키지(Windows, CUDA 빌드)로 배포됩니다. 압축을 풀고 `update.bat`을 실행한 뒤 `run.bat`을 실행합니다. Forge Neo는 [GitHub 저장소](https://github.com/Haoming02/sd-webui-forge-classic)의 `neo` 브랜치를 클론하고 `webui-user.bat`을 실행해
- AUTOMATIC1111의 체크포인트와 확장을 Forge에서 그대로 쓸 수 있나요?
- 가능한 경우가 많지만 모든 확장이 그런 것은 아닙니다. Forge의 README에는 기존 AUTOMATIC1111 설치의 체크포인트와 확장을 재사용할 수 있는 고급 설치 방법이 설명되어 있으며, 무엇을 하는지 알고 진행해야 한다는 경고가 있습니다. 모든 확장의 호환성이 보장되는 것은 아닙니다. Forge Neo에는 AUTOMATIC1111 설치의 모델 폴더를 불러오는 실행 옵션 `--forge-ref-a1111-home`도 있습니다.
- Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, Forge UI, SD WebUI Forge는 모두 같은 것인가요?
- 네. 이름은 Stable Diffusion WebUI Forge, Stable Diffusion Web UI Forge, SD WebUI Forge, webui-forge, 그냥 Forge 등 여러 방식으로 표기되지만 모두 lllyasviel의 저장소, 즉 AUTOMATIC1111 WebUI의 포크를 가리킵니다. Forge Neo, Forge Classic, reForge는 별도의 포크이며 원본의 다른 이름이 아닙니다.
- https://github.com/Haoming02/sd-webui-forge-classic
- GitHub의 Forge Neo 및 Classic
- Neo와 Classic 브랜치의 저장소로, README, 설치 단계, 릴리스 목록이 있습니다.
- https://github.com/Panchovix/stable-diffusion-webui-reForge
- reForge 포크의 저장소로, 설명과 라이선스 정보가 있습니다.

## Removed or replaced original lines (justification, vs origin/main)

Each original line that no longer appears unchanged, with the reason. Line numbers refer to origin/main.

| Locale | Line | Original line (start) | Reason |
|---|---|---|---|
| en | 15 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| en | 17 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| en | 21 | title: 'Stable Diffusion WebUI Forge Review: Faster, Lower-VRAM AUTOMA | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| en | 24 | metaDescription: 'Stable Diffusion WebUI Forge is a free AGPL-3.0 fork | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| en | 38 | answer: 'Stable Diffusion WebUI Forge is a free, open-source (AGPL-3.0 | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| en | 47 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| en | 71 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge is a free, | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| en | 72 | { type: 'plain-terms', text: 'Forge is the same basic Stable Diffusion | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| en | 118 | note: `Forge's own NEWS.md documented a planned migration to Gradio 5, | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| en | 133 | note: 'Forge\'s own README maintains a status table tracking which com | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| en | 171 | note: 'There is no single official .exe or .dmg installer — Windows us | Kept in full; appended: no separate official website, README documents Windows only. |
| en | 192 | '**GPU Weight:** the same guide warns that a GPU Weight set too high c | Wording fix: "fall back to GPU problems" was garbled English; now "cause GPU problems". |
| en | 217 | { 'Aspect': 'Backend / memory management', 'Forge': 'Rebuilt UNet-patc | Risk fix (D2): comparison cell now states the aim, not a result. |
| en | 294 | { q: 'Is Forge the same as AUTOMATIC1111\'s Stable Diffusion WebUI?',  | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| en | 301 | { q: 'What should I use instead of Forge?', a: 'If you want actively d | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| de | 334 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| de | 336 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| de | 340 | title: 'Stable Diffusion WebUI Forge Review: Schnellerer, VRAM-sparend | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| de | 343 | metaDescription: 'Stable Diffusion WebUI Forge ist ein freier AGPL-3.0 | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| de | 357 | answer: 'Stable Diffusion WebUI Forge ist eine kostenlose, quelloffene | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| de | 366 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| de | 390 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge ist ein ko | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| de | 391 | { type: 'plain-terms', text: 'Forge ist im Kern dieselbe Stable-Diffus | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| de | 437 | note: `Forges eigene NEWS.md dokumentierte eine geplante Migration auf | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| de | 452 | note: 'Forges eigene README pflegt eine Statustabelle, die zeigt, welc | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| de | 490 | note: 'Es gibt keinen einzelnen offiziellen .exe- oder .dmg-Installer  | Kept in full; appended: no separate official website, README documents Windows only. |
| de | 536 | { 'Aspekt': 'Backend / Speicherverwaltung', 'Forge': 'Neu gebautes UNe | Risk fix (D2): comparison cell now states the aim, not a result. |
| de | 610 | { q: 'Was ist Stable Diffusion WebUI Forge?', a: 'Stable Diffusion Web | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| de | 613 | { q: 'Ist Forge dasselbe wie AUTOMATIC1111s Stable Diffusion WebUI?',  | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| de | 620 | { q: 'Was sollte ich statt Forge verwenden?', a: 'Wer aktiv entwickelt | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| fr | 653 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| fr | 655 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| fr | 659 | title: 'Stable Diffusion WebUI Forge Avis: le fork AUTOMATIC1111 plus  | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| fr | 662 | metaDescription: 'Stable Diffusion WebUI Forge est un fork libre d\'AU | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| fr | 676 | answer: 'Stable Diffusion WebUI Forge est une application web locale g | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| fr | 685 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| fr | 709 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge est un for | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| fr | 710 | { type: 'plain-terms', text: 'Forge, c\'est la même application web de | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| fr | 756 | note: `Le NEWS.md de Forge documentait une migration prévue vers Gradi | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| fr | 771 | note: 'Le propre README de Forge tient à jour un tableau de statut ind | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| fr | 809 | note: 'Il n\'existe pas d\'installateur .exe ou .dmg officiel unique — | Kept in full; appended: no separate official website, README documents Windows only. |
| fr | 855 | { 'Aspect': 'Backend / gestion mémoire', 'Forge': 'Backend de unet pat | Risk fix (D2): comparison cell now states the aim, not a result. |
| fr | 932 | { q: 'Forge est-il identique à la WebUI Stable Diffusion d\'AUTOMATIC1 | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| fr | 939 | { q: 'Que choisir à la place de Forge ?', a: 'Si vous voulez des outil | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| ja | 972 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| ja | 974 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| ja | 978 | title: 'Stable Diffusion WebUI Forgeレビュー：高速・低VRAMなAUTOMATIC1111フォーク', | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| ja | 981 | metaDescription: 'Stable Diffusion WebUI ForgeはAUTOMATIC1111のAGPL-3.0フ | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| ja | 995 | answer: 'Stable Diffusion WebUI Forgeは、無料のオープンソース(AGPL-3.0)のローカル画像生成We | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| ja | 1004 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| ja | 1028 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forgeは、ControlNe | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| ja | 1029 | { type: 'plain-terms', text: 'Forgeは、AUTOMATIC1111 WebUIでおなじみかもしれないSta | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| ja | 1075 | note: `ForgeのNEWS.mdには、2025年3月ごろを目標(代替期限は2025年6月)としたGradio 5への移行予定が記載さ | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| ja | 1090 | note: 'ForgeのREADMEは、どのコンポーネント（拡散バックエンド、メモリ管理、特定のモデルタイプ）が安定していて、どれがまだ「 | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| ja | 1128 | note: '単一の公式.exeや.dmgインストーラーは存在しません。Windowsユーザーは通常上記のパッケージ版ビルドを使い、macO | Kept in full; appended: no separate official website, README documents Windows only. |
| ja | 1251 | { q: 'ForgeはAUTOMATIC1111のStable Diffusion WebUIと同じものですか？', a: 'いいえ、しか | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| ja | 1258 | { q: 'Forgeの代わりに何を使えばよいですか?', a: '積極的に開発されているツールを求めるなら、GitHub APIによれば2 | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| zh | 1291 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| zh | 1293 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| zh | 1297 | title: 'Stable Diffusion WebUI Forge评测：更快、更省显存的AUTOMATIC1111分支', | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| zh | 1300 | metaDescription: 'Stable Diffusion WebUI Forge是AUTOMATIC1111的AGPL-3.0分 | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| zh | 1314 | answer: 'Stable Diffusion WebUI Forge 是一款免费开源（AGPL-3.0）的本地图像生成网页应用，是 C | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| zh | 1323 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| zh | 1347 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge是ControlNet | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| zh | 1348 | { type: 'plain-terms', text: 'Forge本质上是你可能通过AUTOMATIC1111 WebUI了解过的那款S | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| zh | 1394 | note: `Forge 自己的 NEWS.md 记录了迁移到 Gradio 5 的计划，原定于 2025 年 3 月前后，备选时间为 20 | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| zh | 1409 | note: 'Forge自己的README维护着一张状态表，追踪哪些组件（扩散后端、显存管理、特定模型类型）被认为是稳定的，哪些仍"在建设中 | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| zh | 1447 | note: '目前没有单一的官方.exe或.dmg安装程序——Windows用户通常使用上述打包版本，而macOS和Linux用户则通过克隆 | Kept in full; appended: no separate official website, README documents Windows only. |
| zh | 1493 | { '方面': '后端／显存管理', 'Forge': '重构的UNet补丁后端，降低显存占用、加快推理', 'AUTOMATIC1111  | Risk fix (D2): comparison cell now states the aim, not a result. |
| zh | 1570 | { q: 'Forge和AUTOMATIC1111的Stable Diffusion WebUI是同一个东西吗？', a: '不是，但两者关 | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| zh | 1577 | { q: '用什么来替代 Forge？', a: '如果想要仍在积极开发的工具，请比较 ComfyUI、InvokeAI 和 SD.Next | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| es | 1610 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| es | 1612 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| es | 1616 | title: 'Stable Diffusion WebUI Forge, análisis: el fork de AUTOMATIC11 | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| es | 1619 | metaDescription: 'Stable Diffusion WebUI Forge es un fork libre de AUT | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| es | 1633 | answer: 'Stable Diffusion WebUI Forge es una aplicación web local de g | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| es | 1642 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| es | 1666 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge es un fork | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| es | 1667 | { type: 'plain-terms', text: 'Forge es esencialmente la misma aplicaci | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| es | 1713 | note: `El NEWS.md de Forge documentaba una migración prevista a Gradio | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| es | 1728 | note: 'El propio README de Forge mantiene una tabla de estado que hace | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| es | 1766 | note: 'No existe un único instalador oficial .exe o .dmg — los usuario | Kept in full; appended: no separate official website, README documents Windows only. |
| es | 1812 | { 'Aspecto': 'Backend / gestión de memoria', 'Forge': 'Backend de parc | Risk fix (D2): comparison cell now states the aim, not a result. |
| es | 1889 | { q: '¿Forge es lo mismo que la WebUI de Stable Diffusion de AUTOMATIC | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| es | 1896 | { q: '¿Qué puedo usar en lugar de Forge?', a: 'Si quieres herramientas | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| pt | 1929 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| pt | 1931 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| pt | 1935 | title: 'Stable Diffusion WebUI Forge: análise do fork mais rápido e le | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| pt | 1938 | metaDescription: 'Stable Diffusion WebUI Forge é um fork livre do AUTO | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| pt | 1952 | answer: 'O Stable Diffusion WebUI Forge é um aplicativo web local de g | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| pt | 1961 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| pt | 1985 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge é um fork  | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| pt | 1986 | { type: 'plain-terms', text: 'O Forge é basicamente o mesmo aplicativo | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| pt | 2032 | note: `O NEWS.md do Forge documentava uma migração planejada para o Gr | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| pt | 2047 | note: 'O próprio README do Forge mantém uma tabela de status que acomp | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| pt | 2085 | note: 'Não existe um único instalador oficial .exe ou .dmg — usuários  | Kept in full; appended: no separate official website, README documents Windows only. |
| pt | 2131 | { 'Aspecto': 'Backend / gerenciamento de memória', 'Forge': 'Backend d | Risk fix (D2): comparison cell now states the aim, not a result. |
| pt | 2208 | { q: 'O Forge é a mesma coisa que a WebUI de Stable Diffusion do AUTOM | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| pt | 2215 | { q: 'O que usar no lugar do Forge?', a: 'Se você quer ferramentas com | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| ar | 2248 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| ar | 2250 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| ar | 2254 | title: 'مراجعة Stable Diffusion WebUI Forge: نسخة أسرع وأقل استهلاكًا  | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| ar | 2257 | metaDescription: 'Stable Diffusion WebUI Forge فرع مجاني من AUTOMATIC1 | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| ar | 2271 | answer: 'Stable Diffusion WebUI Forge تطبيق ويب محلي مجاني ومفتوح المص | Risk fix (D2): performance claim now worded as the project aim; maintenance status kept. |
| ar | 2280 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| ar | 2304 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge هو نسخة مش | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| ar | 2305 | { type: 'plain-terms', text: 'Forge هو في جوهره نفس تطبيق ويب توليد ال | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| ar | 2351 | note: `وثّق ملف NEWS.md الخاص بـ Forge خطة للانتقال إلى Gradio 5، كان  | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| ar | 2366 | note: 'يحتفظ ملف README الخاص بـ Forge بجدول حالة يتتبّع المكونات (خلف | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| ar | 2404 | note: 'لا يوجد برنامج تثبيت رسمي واحد بصيغة .exe أو .dmg — يستخدم مستخ | Kept in full; appended: no separate official website, README documents Windows only. |
| ar | 2450 | { 'الجانب': 'الخلفية / إدارة الذاكرة', 'Forge': 'خلفية معاد بناؤها لتر | Risk fix (D2): comparison cell now states the aim, not a result. |
| ar | 2527 | { q: 'هل Forge هو نفسه واجهة Stable Diffusion الخاصة بـ AUTOMATIC1111؟ | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| ar | 2534 | { q: 'ماذا أستخدم بدلًا من Forge؟', a: 'إن أردت أدوات تُطوَّر بنشاط فق | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |
| ko | 2567 | next_refresh_due: '2027-05-14', | Date field moved to the date of this run. |
| ko | 2569 | dateModified: '2026-11-14', | Date field moved to the date of this run. |
| ko | 2573 | title: 'Stable Diffusion WebUI Forge 리뷰: 더 빠르고 VRAM을 아끼는 AUTOMATIC1111 | Verified-risk fix (D1): unhedged "faster, lower-VRAM" claim removed from title and hero; no top GSC query contains those words; seoTitle unchanged. |
| ko | 2575 | intro: 'Stable Diffusion WebUI Forge([github.com/lllyasviel/stable-dif | ko: sentence restored/added (B1) so the SD 1.5 / SDXL / Flux VRAM guidance stays on the page; all other text kept. |
| ko | 2576 | metaDescription: 'Stable Diffusion WebUI Forge는 AUTOMATIC1111의 AGPL-3. | Rewritten: names the Forge Neo and reForge forks (GSC/competitor gap), stays within the length budget; status fact "no update since 2025" kept. |
| ko | 2586 | leadAnswerBlock: '**경고: Stable Diffusion WebUI Forge는 2025년 7월 31일 이후  | ko: shortened for the 25-50 word lead rule; the removed VRAM guidance sentence is now in the intro (B1), because the lead would exceed 50 words with it. |
| ko | 2599 | updatedDate: '2026-11', | Date field moved to the date of this run. |
| ko | 2623 | { type: 'one-sentence', text: 'Stable Diffusion WebUI Forge는 ControlNe | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| ko | 2624 | { type: 'plain-terms', text: 'Forge는 AUTOMATIC1111 WebUI에서 익숙할 수도 있는 것 | Risk fix: unhedged performance claim ("faster, less VRAM") now worded as the project aim. |
| ko | 2670 | note: `Forge의 NEWS.md에는 2025년 3월경(대체 시점 2025년 6월)을 목표로 한 Gradio 5 이전 계 | Verified-wrong fact: fork count "1,700+" replaced by "about 1,700" (GitHub API 2026-12-18: 1695). |
| ko | 2685 | note: 'Forge 자체 README는 어떤 구성 요소(디퓨전 백엔드, 메모리 관리, 특정 모델 유형)가 안정적인지, 어떤 | Kept in full; verified newest "Last Test" date (2024-09-09) appended. |
| ko | 2723 | note: '공식 .exe나 .dmg 설치 프로그램은 별도로 존재하지 않습니다. Windows 사용자는 보통 위의 패키지 빌드 | Kept in full; appended: no separate official website, README documents Windows only. |
| ko | 2769 | { '항목': '백엔드 / 메모리 관리', 'Forge': '새로 구축된 UNet 패칭 백엔드, 낮은 VRAM, 빠른 추론', | Risk fix (D2): comparison cell now states the aim, not a result. |
| ko | 2846 | { q: 'Forge는 AUTOMATIC1111의 Stable Diffusion WebUI와 같은 것인가요?', a: '아니요 | Risk fix (D2): "faster, lower-VRAM" in the FAQ answer now worded as the project aim. |
| ko | 2853 | { q: 'Forge 대신 무엇을 써야 하나요?', a: '활발히 개발되는 도구를 원한다면 GitHub API 기준으로 모두  | Verified-outdated fact: push date 2026-11-02 updated per GitHub API; Forge Neo added as alternative. |

## 2026-12-18 (vs origin/main)
- Gibt es Stable Diffusion WebUI Forge auf Deutsch?
- Im [Einstellungscode von Forge](https://raw.githubusercontent.com/lllyasviel/stable-diffusion-webui-forge/main/modules/shared_options.py) gibt es unter „User interface“ die Option Localization (Standard: None). Die Erweiterung [de_DE Localization](https://github.com/Strothis/stable-diffusion-webui-d
- Lässt sich Forge über Stability Matrix installieren?
- Ja. Das [README von Stability Matrix](https://github.com/LykosAI/StabilityMatrix) nennt Stable Diffusion WebUI Forge (und reForge) unter den unterstützten Paketen. Stability Matrix ist eine Desktop-App unter AGPL-3.0, bringt Git und Python mit, teilt den Modellordner zwischen den Paketen und bietet 
- Muss ich mit Forge erzeugte Bilder als KI-generiert kennzeichnen?
- Das hängt von Inhalt und Nutzung ab. [Artikel 50 Absatz 4 der EU-KI-Verordnung](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) verlangt seit dem 2. August 2026 von Betreibern, bei Deepfakes offenzulegen, dass die Inhalte künstlich erzeugt oder manipuliert wurden. Gemeint sind KI-Bild
- Stable Diffusion WebUI Forgeは日本語化できますか?
- Forgeの[設定コード](https://raw.githubusercontent.com/lllyasviel/stable-diffusion-webui-forge/main/modules/shared_options.py)には、「User interface」の設定内にLocalization項目があります(初期値はNone)。AUTOMATIC1111の拡張機能一覧に掲載されている[ja_JP Localization](https://github.com/AI-Creators-Society/stable-diffusion-webui-localization-ja_
- Stability MatrixでForgeをインストールできますか?
- はい。[Stability MatrixのREADME](https://github.com/LykosAI/StabilityMatrix)は、対応パッケージにStable Diffusion WebUI Forge(reForgeも)を挙げています。Stability MatrixはAGPL-3.0のデスクトップアプリで、GitとPythonを内蔵し、モデルフォルダをパッケージ間で共有でき、画面は日本語に対応しています。ただしForge本体の開発状況は変わらず、2025年7月31日以降更新がない点は同じです。PromptQuorumはこの導入方法をテストしていません。
- AGPL-3.0はForgeというソフトウェアのライセンスです。チェックポイントやLoRAにはそれぞれ利用条件があるため、配布ページのライセンスを先に確認してください。著作権侵害は別の問題です。文化庁の[「AIと著作権に関する考え方について」概要](https://www.bunka.go.jp/seisaku/bunkashingikai/chosakuken/pdf/94057901_01.pdf)(令和6年4月)は、生成画像をSNSで公表したり複製物を販売したりする場合、通常の著作権侵害と同じく「類似性」と「依拠性」で判断されると説明しています。両方が認められ、権利制限規定にも当たらなけ
- Stable Diffusion WebUI Forge를 한글로 표시할 수 있나요(한글패치)?
- Forge의 [설정 코드](https://raw.githubusercontent.com/lllyasviel/stable-diffusion-webui-forge/main/modules/shared_options.py)에는 「User interface」 설정 안에 Localization 항목이 있고, 기본값은 None입니다. AUTOMATIC1111 확장 목록에 올라 있는 [ko_KR Localization](https://github.com/36DB/stable-diffusion-webui-localization-ko_KR) 확장을 
- Stability Matrix로 Forge를 설치할 수 있나요?
- 네. [Stability Matrix README](https://github.com/LykosAI/StabilityMatrix)는 지원 패키지 목록에 Stable Diffusion WebUI Forge를 올려 두었습니다. reForge도 목록에 있습니다. Stability Matrix는 AGPL-3.0 데스크톱 앱으로, Git과 Python을 내장하고 모델 폴더를 패키지끼리 공유하며, 화면은 한국어를 지원합니다. Forge 자체의 개발 상태가 달라지는 것은 아니므로 2025년 7월 31일 이후 업데이트가 없다는 점은 그대로입니다.
- Forge로 만든 이미지를 상업적으로 사용해도 되나요?
- AGPL-3.0은 Forge 소프트웨어에 적용되는 라이선스이고, 사용하는 체크포인트와 LoRA에는 각각의 이용 조건이 있으므로 모델 페이지의 라이선스를 먼저 확인해야 합니다. 저작권 침해 문제는 별개입니다. 문화체육관광부와 한국저작권위원회가 2025년 6월 발간한 [생성형 AI 결과물 저작권 분쟁 예방 안내서(영문본)](https://www.copyright.or.kr/eng/doc/etc_pdf/Guide_to_Preventing_Copyright_Disputes_Related_to_Generative_AI_Outputs.pdf)
